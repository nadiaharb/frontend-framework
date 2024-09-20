import {createElement} from './dom/createElem'
import { setRootComponent } from './eventSysytem/renderApp'
import { renderApp } from './eventSysytem/renderApp'
import { Router } from "./core/router"
import {store} from "./core/stateManager"
import { initializeStore } from "./core/stateManager"
import { Button } from "./components/button"
import { HttpClient } from "./core/httpClient"
import { LazyDropdown } from "./features/lazydrop"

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
    
    const itemId = parseInt(path.split('/')[2], 10) - 1; // Get the specific todo
    const selectedTodo = todo[itemId];

    if (!selectedTodo) {
        return createElement('div', {
            children: [createElement('p', { children: ['Todo item not found'] })]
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

    return createElement('div', {
        children: [
            Button({
                id: 'home-button',
                onClick: () => router.navigate('/'),
                children: '<<<Home'
            }),
            createElement('h2', { children: ['Todo Item'] }),
            editingIndex === itemId 
                ? createElement('div', {
                    children: [
                        createElement('input', {
                            attrs: {
                                props: { type: 'text', value: localEditedTodo }, // Use local variable
                                events: { onInput: handleInputChange }
                            }
                        }),
                        createElement('button', {
                            attrs: {
                                props: { class: 'save-button' },
                                events: { onClick: handleSave }
                            },
                            children: ['Save']
                        }),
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
                        createElement('p', { children: [`Todo: ${selectedTodo.text}`] }),
                        createElement('button', {
                            attrs: {
                                props: { class: 'edit-button' },
                                events: { onClick: handleEdit }
                            },
                            children: ['Edit']
                        }),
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
