import { createElement } from './dom/createElem'
import { setRootComponent } from './eventSystem/renderApp'
import {renderApp} from './eventSystem/renderApp'
import { Router } from "./core/router"
import { Store } from './core/stateManager'
import { store } from './core/stateManager'
import { initializeStore } from "./core/stateManager"
import { Button } from "./components/button"
import { Div } from "./components/div"
import { Form } from "./components/form"
import { Label } from "./components/label"
import { Paragraph } from "./components/paragraph"
import { Input } from "./components/input"
import { HttpClient } from "./core/httpClient"
import { LazyDropdown } from "./features/lazydrop"

//CODE BY USER OF FRAMEWORK 
// TODO PAGE



//it like useState in React //those values will be saved in local storage
let initialState = {
    todo: [],
    fact: "", //cat fact to demonstrate httpClient getting data from external api
    showTestComponent: true,
    textContent: "Hello",
    editingIndex: null,
    editedTodo: "",
    startIndex: 0,  //lazy dropdown
    endIndex: 20   //lazy dropdown
};
initializeStore(initialState);

//routes
const routes = {
    '/': App,
    '/todo': TodoComponent,
    '/items/:id': ItemsComponent,
    '/404': NotFoundComponent,
    '/cats': CatFactComponent,
    '/test': TestComponent,
};

// Initialize the router
const router = new Router(routes);


//main component(Home PAge) (will contain nav buttons)

export function App({ path, queryParams }) {
    return Div({
        id: "main-app", // Main container
        class: "any",
        style: 'background-color: lightblue;',
        children: [
            // Navigation Buttons
            Div({
                id: 'navigation',
                class: "nav",
                children: [
                    Button({
                        id: 'home-button',
                        onClick: () => router.navigate('/'),
                        children: 'Home'
                    }),
                    Button({
                        id: 'todo-button',
                        onClick: () => router.navigate('/todo'),
                        children: 'Todo'
                    }),
                    Button({
                        id: 'contact-button',
                        onClick: () => router.navigate('/cats'),
                        children: 'Bonus'
                    }),
                    Button({
                        id: 'tst-button',
                        onClick: () => router.navigate('/test'),
                        children: 'Test'
                    })
                ]
            }),

            // Main Content
            createElement('div', {
                children: [
                    createElement('h1', {
                        attrs: {
                            props: { id: 'header', class: 'class' }
                        },
                        children: ['Todo App'] // Change the header text to 'Todo App'
                    })
                ]
            })
        ]
    });
}
setRootComponent(App);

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
            Label({ forId: 'todo-header', children: 'TODO Page' }),
            Div({
                id: 'todo-list',
                children: todo.map((item, index) =>
                    Div({
                        id: `todo-item-${index}`,
                        children: [
                            Label({
                                forId: `todo-text-${index}`,
                                children: item.text,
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
                        // Added empty value since otherwise it shows undefined for some reason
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
                id: 'home-button',
                onClick: () => router.navigate('/'),
                children: '<<<Home'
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
                            onClick: handleSave
                        }),
                        Button({
                            id: 'cancel-button',
                            children: 'Cancel',
                            onClick: handleCancel
                        })
                    ]
                })
                : Div({
                    children: [
                        Paragraph({
                            children: [`Todo: ${selectedTodo.text}`]
                        }),
                        Button({
                            id: 'edit-button',
                            children: 'Edit',
                            onClick: handleEdit
                        }),
                        Button({
                            id: 'delete-button',
                            children: 'Delete',
                            onClick: handleDelete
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
            const data = await HttpClient.get('https://catfact.ninja/fact');//getting data from external api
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
        children: [
            // Home Button
            Button({
                id: 'home-button',
                onClick: () => router.navigate('/'),
                children: '<<<Home'
            }),
            createElement('h2', { children: ['Cat Fact'] }),
            Paragraph({
                children: [store.getState().fact || 'No fact loaded yet.'] // Display the fact from the store or default message
            }),
            // Add a button to fetch a random cat fact
            Button({
                id: 'get-fact-button',
                onClick: fetchCatFact, // Fetch a new fact when the button is clicked
                children: 'Get Random Cat Fact'
            })
        ]
    });
}

//TEST   LazyDropdown as a bonus


export function TestComponent() {
    // Example array of 10k items
    const largeOptionsArray = Array.from({ length: 10000 }, (_, i) => `Option ${i + 1}`);
    // console.log(largeOptionsArray, "large")
    return Div({
        children: [
            // Home Button
            Button({
                id: 'home-button',
                onClick: () => router.navigate('/'),
                children: '<<< Home'
            }),
            createElement('h2', { children: ['Test Component'] }),
            Paragraph({
                children: ['This is a test component for lazy dropdown']
            }),
            // Integrate LazyDropdown here
            LazyDropdown({ options: largeOptionsArray })
        ]
    });
}

//Not found page
function NotFoundComponent() {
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

//re-render on state update(for example new item added to todo list)
store.subscribe(() => {
    renderApp();
    // Ensure the current route is re-rendered
    router.handleRouteChange();
});
// Trigger the first render
renderApp();
