import { createElement } from 'pmk-nh-framework/src/dom/createElem'
import { renderApp } from 'pmk-nh-framework/src/eventSystem/renderApp'
import { store } from 'pmk-nh-framework/src/core/stateManager'
import { Button } from 'pmk-nh-framework/src/components/button'
import { HttpClient } from 'pmk-nh-framework/src/core/httpClient'
import { LazyDropdown } from 'pmk-nh-framework/src/features/lazydrop'
import { router } from './main'
import { setRootComponent } from 'pmk-nh-framework/src/eventSystem/renderApp'
import { Div } from '../../framework/src/components/div'
import { Input } from '../../framework/src/components/input'
import { Form } from '../../framework/src/components/form'
import { Label } from '../../framework/src/components/label'
import { Paragraph } from '../../framework/src/components/paragraph'


//main component(Home PAge) (will contain nav buttons)


export function App({ path, queryParams }) {
    return Div({
        id: "main-app", // Main container
        children: [
            // Header with content
            createElement('h1', {
                attrs: {
                    props: { class: 'header' }
                },
                children: ['Example App'] // Replace with your desired content
            }),

            // Hamburger Menu
            Div({
                id:'outer-menu',
                children: [
                    
                    Div({
                        id: 'menu',
                        children: [
                            Div({
                            
                                children: [
                                    Div({
                                        children: [
                                            createElement('ul', {
                                                children: [
                                                    // Navigation buttons within the menu
                                                    
                                                    createElement('li', {
                                                        children: [
                                                            Button({
                                                                id: 'todo-button',
                                                                onClick: () => router.navigate('/todo'),
                                                                children: 'Todo App'
                                                            })
                                                        ]
                                                    }),
                                                    createElement('li', {
                                                        children: [
                                                            Button({
                                                                id: 'contact-button',
                                                                onClick: () => router.navigate('/cats'),
                                                                children: 'Bonus'
                                                            })
                                                        ]
                                                    }),
                                                    createElement('li', {
                                                        children: [
                                                            Button({
                                                                id: 'tst-button',
                                                                onClick: () => router.navigate('/test'),
                                                                children: 'Lazy Rendering'
                                                            })
                                                        ]
                                                    })
                                                ]
                                            })
                                        ]
                                    })
                                ]
                            })
                        ]
                    })
                ]
            })
        ]
    });
}



//Todo page
export function TodoComponent() {
    const { todo } = store.getState();  // Access todo list from the store

    // Local variable to hold the new todo text
    let localNewTodo = '';

    // Handle input change for new todo
    const handleInputChange = (event) => {
        localNewTodo = event.target.value;
    };

    // Handle form submission to add a new todo
    const handleSubmit = (event) => {
        event.preventDefault();
        if (localNewTodo.trim()) {
            // Add the new todo with 'done' status as false
            store.setState({ todo: [...todo, { text: localNewTodo, done: false }] });
            renderApp(); // Trigger re-render
        }
    };

    // Handle item click to navigate to individual item for editing
    const handleItemClick = (itemId) => {
        router.navigate(`/items/${itemId}`);
    };

    // Handle clearing all todos
    const handleClearTodos = () => {
        store.setState({ todo: [] });
        renderApp(); // Trigger re-render
    };

    // Handle marking a todo as done
    const handleMarkAsDone = (index) => {
        const updatedTodos = [...todo];
        updatedTodos[index].done = !updatedTodos[index].done;  // Toggle 'done' status
        store.setState({ todo: updatedTodos });
        renderApp(); // Trigger re-render
    };

    return Div({
        id: 'todo-page',
        children: [
            Button({
                id: 'home-button',
                onClick: () => router.navigate('/'),
                children: '<<<Home'
            }),
            Paragraph({
                id:"todo-p",
                children: ['Todo Page']
            }),
            Div({
                id: 'todo-list',
                children: todo.map((item, index) =>
                    Div({
                        id: `todo-item-${index}`,
                        children: [
                            Label({
                                forId: `todo-text-${index}`,
                                children: [
                                    // Checkmark if the item is done
                                    item.done ? '✔️ ' : '', // Unicode checkmark character
                                    item.text // The todo text
                                ],
                                style: `text-decoration: ${item.done ? 'line-through' : 'none'}`
                            }),
                            Button({
                                id: `modify-button-${index}`,
                                onClick: () => handleItemClick(index + 1),
                                children: 'Modify',
                                style: item.done ? 'display: none' : ''
                            }),
                            Button({
                                id: `done-button-${index}`,
                                onClick: () => handleMarkAsDone(index),
                                children: item.done ? 'Undo' : 'Mark as Done'
                            })
                        ]
                    })
                )
            }),
            Form({
                id: 'todo-form',
                onSubmit: handleSubmit,
                children: [
                    Input({
                        id: 'todo-input',
                        placeholder: 'Enter new todo',
                       
                        value: "",
                        onInput: handleInputChange
                    }),
                    Button({
                        id: 'submit-button',
                        children: 'Submit'
                    })
                ]
            }),
            Button({
                id: 'clear-todo-button',
                onClick: handleClearTodos,
                children: 'Clear Todos'
            })
        ]
    });
}





//page to demonstrate Router dynamic urls(/items/:id)
export function ItemsComponent({ path }) {
    const { todo, editingIndex, editedTodo } = store.getState();

    const itemId = parseInt(path.split('/')[2], 10) - 1; // Get the specific todo
    const selectedTodo = todo[itemId];

    if (!selectedTodo) {
        return Div({
            children: [
                Paragraph({
                    children: ['Todo item not found']
                })
            ]
        });
    }
    let localEditedTodo = editedTodo || selectedTodo.text; // Temporary local state

    const handleInputChange = (event) => {
        localEditedTodo = event.target.value; // Update local variable instead
    };

    const handleSave = () => {
        if (localEditedTodo.trim()) {
            const updatedTodos = [...todo];
            updatedTodos[itemId] = { ...selectedTodo, text: localEditedTodo };
            store.setState({ todo: updatedTodos, editingIndex: null, editedTodo: '' });
            renderApp();
        }
    };

    const handleDelete = () => {
        const updatedTodos = todo.filter((_, index) => index !== itemId);
        store.setState({ todo: updatedTodos });
        renderApp();
        router.navigate('/todo');
    };

    const handleEdit = () => {
        store.setState({ editingIndex: itemId, editedTodo: selectedTodo.text });
    };

    const handleCancel = () => {
        store.setState({ editingIndex: null, editedTodo: '' });
        router.navigate('/todo');
    };

    return Div({
        children: [
           
            Button({
                id: 'todo-button',
                onClick: () => router.navigate('/todo'),
                children: '<<< Todo List'
            }),
            createElement('h2', { children: ['Todo Item'] }),
            editingIndex === itemId
                ? Div({
                    children: [
                        Input({
                            id: 'edit-input',
                            type: 'text',
                            value: localEditedTodo,
                            onInput: handleInputChange
                        }),
                        Button({
                            id: 'save-button',
                            children: 'Save',
                            onClick: handleSave,
                            style: 'background-color: green; color: white;'
                        }),
                        Button({
                            id: 'cancel-button',
                            children: 'Cancel',
                            onClick: handleCancel,
                            style: 'background-color: red; color: white;'
                        })
                    ]
                })
                : Div({
                    id: "edit-text",
                    children: [
                        Paragraph({
                            children: [`${selectedTodo.text}`]
                        }),
                        Button({
                            id: 'edit-button',
                            children: 'Edit',
                            onClick: handleEdit,
                            style: 'background-color: yellow; color: black; width:5rem;' // Yellow color for Edit button
                        }),
                        Button({
                            id: 'delete-button',
                            children: 'Delete',
                            onClick: handleDelete,
                            style: 'background-color: red; color: white;' // Red color for Delete button
                        })
                    ]
                })
        ]
    });
    
    
}


//demonstrate HTTPClient 
export function CatFactComponent() {
    // Function to fetch the cat fact and update the global state
    const fetchCatFact = async () => {
        try {
            const data = await HttpClient.get('https://catfact.ninja/fact'); // getting data from external API
            if (data && data.fact) {
                store.setState({ fact: data.fact }); // Update the global state with the fetched fact
            } else {
                store.setState({ fact: 'Failed to fetch cat fact' });
            }
        } catch (err) {
            store.setState({ fact: 'An error occurred while fetching cat fact' });
        }
    };

    // Render the component that will show the cat fact and the button
    return Div({
        id: "cat-div",
        children: [
            // Home Button
            Button({
                id: 'home-button',
                onClick: () => router.navigate('/'),
                children: '<<<Home'
            }),
            createElement('h2', { children: ['Cat Fact'] }),
            Paragraph({
                id: "cat-txt",
                children: [store.getState().fact || 'No fact loaded yet.'] // Display the fact from the store or default message
            }),
            // Add a button to fetch a random cat fact
            Div({
                style: "display: flex; justify-content: center; margin-top: 20px;", // Centering styles
                children: [
                    Button({
                        id: 'get-fact-button',
                        onClick: fetchCatFact, // Fetch a new fact when the button is clicked
                        children: 'Get Random Cat Fact',
                        style: "padding: 10px 20px; font-size: 16px; background-color:darkblue;" // Optional button styling
                    })
                ]
            })
        ]
    });
}




//TEST   LazyDropdown as a bonus


export function TestComponent() {
    // Example array of 10k items
    const largeOptionsArray = Array.from({ length: 10000 }, (_, i) => `Option ${i + 1}`);
    // console.log(largeOptionsArray, "large")
    return createElement('div', {
        attrs: { props: { id: 'test-component' } },
        children: [
             // Home Button
             Button({
                id: 'home-button',
                onClick: () => router.navigate('/'),
                children: '<<<Home'
            }),
            createElement('h2', { children: ['Test Component'] }),
            Paragraph({
                children: ['This is a test component for lazy rendering, for those dropdown lists with many options']
            }),
            
            // Integrate LazyDropdown here
            LazyDropdown({ options: largeOptionsArray })
        ]
    });
}

//Not found page

export function NotFoundComponent() {
    console.log("Not found")
    return Div({
        children: [
            createElement('h2', {
                children: ['404 Not Found']
            }),
            Paragraph({
                children: ['The page you are looking for does not exist.']
            })
        ]
    });
}

setRootComponent(App);