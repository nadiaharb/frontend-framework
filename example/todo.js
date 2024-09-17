import {createElement} from "../framework/src/core/dom"
import { renderApp } from "../framework/src/core/eventSystem"
import { Router } from "../framework/src/core/router"
import {store} from "../framework/src/core/stateManager"
import { initializeStore } from "../framework/src/core/stateManager"
import { Button } from "../framework/src/core/component"
import { HttpClient } from "../framework/src/core/httpClient"
import { LazyDropdown } from "../framework/src/core/lazydrop"


//CODE BY USER OF FRAMEWORK 
// TODO PAGE
//it like useState in React //those values will be saved in local storage
let initialState = { 
     todo: [], 
    fact:"", //cat fact to demonstrate httpClient getting data from external api
    showTestComponent:true,
    textContent:"Hello", 
    editingIndex:null, 
    editedTodo: "", 
    startIndex:0,  //lazy dropdown
    endIndex:20   //lazy dropdown
};
initializeStore(initialState);

//routes
const routes = {
    '/': App,
    '/todo': TodoComponent,
    '/items/:id': ItemsComponent,
    '/404': NotFoundComponent,
    '/cats': CatFactComponent,
    '/test':TestComponent,
  };
  
  // Initialize the router
  const router = new Router(routes);


//main component(Home PAge) (will contain nav buttons)

export function App({ path, queryParams }) {
    return createElement('div', {
        attrs: {
            props: { id: "main-app", class: 'any yoo', style: 'background-color: lightblue;' } // Main container
        },
        children: [
            // Navigation Buttons
            createElement('div', {
                attrs: {
                    props: { id: 'navigation', class: "nav" }
                },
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

    return createElement('div', {
        attrs: { props: { id: 'todo-page' } },
        children: [
            // Home Button
            Button({
                id: 'home-button',
                onClick: () => router.navigate('/'),
                children: '<<<Home'
            }),
            createElement('h2', {
                attrs: { props: { id: 'todo-header' } },
                children: ['TODO Page']
            }),
            createElement('div', {
                attrs: { props: { id: 'todo-list' } },
                children: todo.map((item, index) => {
                    return createElement('div', {
                        attrs: { props: { class: 'todo-item' } },
                        children: [
                            createElement('p', {
                                attrs: {
                                    props: {
                                        class: `todo-text ${item.done ? 'done' : ''}`,
                                        style: `text-decoration: ${item.done ? 'line-through' : 'none'}`  // Strikethrough if marked as done
                                    },
                                   // events: { onClick: () => handleItemClick(index + 1) } // Navigate to item details
                                },
                                children: [item.text]  // Display the text of the todo
                            }),
                            // Modify Button
                            createElement('button', {
                                attrs: {
                                    props: { class: 'modify-button',
                                        style: `display: ${item.done ? 'none' : ''}` 
                                     },
                                    events: { onClick: () => handleItemClick(index + 1) } // Navigate to item page for editing
                                },
                                children: ['Modify']
                            }),
                            // Mark as Done Button
                            createElement('button', {
                                attrs: {
                                    props: { class: 'done-button' },
                                    events: { onClick: () => handleMarkAsDone(index) } // Mark todo as done or undone
                                },
                                children: [item.done ? 'Undo' : 'Mark as Done']  // Toggle button text based on the status
                            })
                        ]
                    });
                })
            }),
            createElement('form', {
                attrs: {
                    props: { id: 'todo-form' },
                    events: { onSubmit: handleSubmit }
                },
                children: [
                    createElement('input', {
                        attrs: {
                            props: { id: 'todo-input', type: 'text', placeholder: 'Enter new todo' },
                            events: { onInput: handleInputChange }
                        }
                    }),
                    createElement('button', {
                        attrs: { props: { type: 'submit' } },
                        children: ['Submit']
                    })
                ]
            }),
            // Clear Todo Button
            createElement('button', {
                attrs: {
                    props: { id: 'clear-todo-button' },
                    events: { onClick: handleClearTodos }
                },
                children: ['Clear Todos']
            })
        ]
    });
}





//page to demonstrate Router dynamic urls(/items/:id)
export function ItemsComponent({ path }) {
    const { todo, editingIndex, editedTodo } = store.getState();
    
    // Extract item ID from the path (e.g., /items/3)
    const itemId = parseInt(path.split('/')[2], 10) - 1; // URL format is /items/:id (adjusting for 0-based index)
    const selectedTodo = todo[itemId]; // Get the specific todo by index

    // If there's no todo for the given ID, return early
    if (!selectedTodo) {
        return createElement('div', {
            children: [createElement('p', { children: ['Todo item not found'] })]
        });
    }

    // Handle input change for editing the todo
    const handleInputChange = (event) => {
        const value = event.target.value;
        store.setState({ editedTodo: value }); // Update editedTodo in the store
    };

    // Handle saving the edited todo
    const handleSave = () => {
        const { editedTodo, todo } = store.getState();
        if (editedTodo.trim()) {
            const updatedTodos = [...todo];
            updatedTodos[itemId] = { ...selectedTodo, text: editedTodo }; // Update the specific todo's text
            store.setState({ todo: updatedTodos, editingIndex: null, editedTodo: '' });
            renderApp(); // Re-render after saving
        }
    };

    // Handle deleting the todo and navigate back to the main todo list
    const handleDelete = () => {
        const updatedTodos = todo.filter((_, index) => index !== itemId); // Remove the selected todo
        store.setState({ todo: updatedTodos });
        renderApp(); // Re-render after deleting

        // Navigate back to the main todo list
        router.navigate('/todo'); // Assuming your main todo component is at /todo
    };

    // Handle starting the edit process
    const handleEdit = () => {
        store.setState({ editingIndex: itemId, editedTodo: selectedTodo.text });
    };

    // Handle canceling the edit and navigating back
    const handleCancel = () => {
        store.setState({ editingIndex: null, editedTodo: '' });
        router.navigate('/todo'); // Navigate back to the todo list
    };

    return createElement('div', {
        children: [
             // Home Button
             Button({
                id: 'home-button',
                onClick: () => router.navigate('/'),
                children: '<<<Home'
            }),
            createElement('h2', { children: ['Todo Item'] }),
            // Conditionally show either the edit form or the todo with "Edit" and "Delete" buttons
            editingIndex === itemId 
                ? createElement('div', {
                    children: [
                        // Input field to edit the todo
                        createElement('input', {
                            attrs: {
                                props: { type: 'text', value: editedTodo || selectedTodo.text }, // Default to selectedTodo if editedTodo is not yet set
                                events: { onInput: handleInputChange }
                            }
                        }),
                        // Save button to save the edited todo
                        createElement('button', {
                            attrs: {
                                props: { class: 'save-button' },
                                events: { onClick: handleSave }
                            },
                            children: ['Save']
                        }),
                        // Cancel button to cancel editing and go back
                        createElement('button', {
                            attrs: {
                                props: { class: 'cancel-button' },
                                events: { onClick: handleCancel }
                            },
                            children: ['Cancel']
                        })
                    ]
                })
                : createElement('div', {
                    children: [
                        // Display the todo text
                        createElement('p', { children: [`Todo: ${selectedTodo.text}`] }),
                        // Edit button
                        createElement('button', {
                            attrs: {
                                props: { class: 'edit-button' },
                                events: { onClick: handleEdit }
                            },
                            children: ['Edit']
                        }),
                        // Delete button to delete the todo
                        createElement('button', {
                            attrs: {
                                props: { class: 'delete-button' },
                                events: { onClick: handleDelete }
                            },
                            children: ['Delete']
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
    return createElement('div', {
        attrs: { props: { id: 'cat-fact' } },
        children: [
             // Home Button
             Button({
                id: 'home-button',
                onClick: () => router.navigate('/'),
                children: '<<<Home'
            }),
            createElement('h2', { children: ['Cat Fact'] }),
            createElement('p', { children: [store.getState().fact || 'No fact loaded yet.'] }), // Display the fact from the store or default message
            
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
            createElement('p', { children: ['This is a test component for lazy dropdown'] }),
            
            // Integrate LazyDropdown here
            LazyDropdown({ options: largeOptionsArray })
        ]
    });
}

//Not found page
function NotFoundComponent() {
    console.log("not founds")
    return createElement('div', {
        attrs: {
            props: { id: 'not-found' }
        },
        children: [
            createElement('h2', {
                attrs: {
                    props: { id: 'not-found-header' }
                },
                children: ['404 Not Found']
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
