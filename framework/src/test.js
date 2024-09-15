import {createElement} from "./core/dom"
import { render } from "./core/dom"
import { mount } from "./core/eventSystem"
import { diff } from "./core/dom"
import { renderApp } from "./core/eventSystem"
import { Router } from "./core/router"
import {store} from "./core/stateManager"
import { initializeStore } from "./core/stateManager"
import { Button } from "./core/component"
import { HttpClient } from "./core/httpClient"
import { LazyDropdown } from "./core/lazydrop"
////TEST APP TODO AND COUNTER
/*
const createVApp=(count)=>createElement('div', {
    attrs: {
        id:"app",
        dataCount: count,
    },
    children:[
        String(count),
        String("HELLO"),
       createElement('img', {
        attrs:{
            props:{
            src: "https://media3.giphy.com/media/v1.Y2lkPTc5MGI3NjExN2Z5amxua3h3cjhhbXJyd3h2cmI3cWhmbWs2ZXZzOWcwOHBzMXVoZSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/Im6d35ebkCIiGzonjI/giphy.webp"}
        },
       })
    ]
})

let count=0
let vApp=createVApp(count)
const $app =render(vApp)

let $rootEl=mount($app, document.getElementById("app"))

setInterval(()=>{
    count++
const vNewApp=createVApp(count)
const patch=diff(vApp,vNewApp)
$rootEl=patch($rootEl)
vApp=vNewApp
},1000)
console.log($app)

*/

//CODE BY USER OF FRAMEWORK 
// TODO PAGE
//it like useState in React //those values will be saved in local storage
let initialState = { 
    count: 0, todo: [], 
    fact:"",
    showTestComponent:true,
    textContent:"Hello", 
    editingIndex:null, 
    editedTodo: "", 
    startIndex:0, 
    endIndex:20
};
initializeStore(initialState);


export function TodoComponent() {
    const { todo, newTodo, editingIndex, editedTodo } = store.getState();

    // Local variables to handle input changes
    let localNewTodo = newTodo;
    let localEditedTodo = editedTodo;

    // Handle input change for new todo or edit mode
    const handleInputChange = (event) => {
        const value = event.target.value;
        if (editingIndex !== null) {
            localEditedTodo = value; // Update local variable for editing
        } else {
            localNewTodo = value; // Update local variable for new todo
        }
    };

    // Handle form submission to add or edit a todo
    const handleSubmit = (event) => {
        event.preventDefault();
        if (editingIndex !== null) {
            // Save the edited todo
            const updatedTodos = [...todo];
            updatedTodos[editingIndex] = localEditedTodo;
            store.setState({ todo: updatedTodos, editingIndex: null, editedTodo: '', newTodo: '' });
        } else if (localNewTodo.trim()) {
            // Add new todo
            store.setState({ todo: [...todo, localNewTodo], newTodo: '' });
        }
        renderApp(); // Trigger re-render
    };

    // Handle item click to navigate
    const handleItemClick = (itemId) => {
        router.navigate(`/items/${itemId}`);
    };

    // Handle clearing all todos
    const handleClearTodos = () => {
        store.setState({ todo: [] });
        renderApp(); // Trigger re-render
    };

    // Handle deleting a todo
    const handleDeleteTodo = (index) => {
        const updatedTodos = todo.filter((_, i) => i !== index); // Remove the selected todo
        store.setState({ todo: updatedTodos });
        renderApp(); // Trigger re-render
    };

    // Handle editing a todo
    const handleEditTodo = (index) => {
        store.setState({ editingIndex: index, editedTodo: todo[index] });
        
        renderApp(); // Trigger re-render to show the input field
    };

    return createElement('div', {
        attrs: { props: { id: 'todo-page' } },
        children: [
            createElement('h2', {
                attrs: { props: { id: 'todo-header' } },
                children: ['TODO Page']
            }),
            createElement('div', {
                attrs: { props: { id: 'todo-list' } },
                children: todo.map((item, index) => {
                    if (editingIndex === index) {
                        // Render an input field for the todo being edited
                        return createElement('div', {
                            attrs: { props: { class: 'todo-item-edit' } },
                            children: [
                                createElement('input', {
                                    attrs: {
                                        props: { type: 'text', value: localEditedTodo }, // Input for editing
                                        events: { onInput: handleInputChange }
                                    }
                                }),
                                createElement('button', {
                                    attrs: {
                                        props: { class: 'save-button' },
                                        events: { onClick: handleSubmit } // Save the edited value
                                    },
                                    children: ['Save']
                                }),
                                createElement('button', {
                                    attrs: {
                                        props: { class: 'cancel-button' },
                                        events: { onClick: () => {
                                            store.setState({ editingIndex: null, editedTodo: '' });
                                            renderApp(); // Cancel editing and re-render
                                        }}
                                    },
                                    children: ['Cancel']
                                })
                            ]
                        });
                    } else {
                        // Render the todo normally with edit and delete buttons
                        return createElement('div', {
                            attrs: { props: { class: 'todo-item' } },
                            children: [
                                createElement('p', {
                                    attrs: {
                                        props: { class: 'todo-text' },
                                        events: { onClick: () => handleItemClick(index + 1) } // Navigate to item details
                                    },
                                    children: [item]
                                }),
                                // Edit Button
                                createElement('button', {
                                    attrs: {
                                        props: { class: 'edit-button' },
                                        events: { onClick: () => handleEditTodo(index) } // Enable editing mode for this todo
                                    },
                                    children: ['Edit']
                                }),
                                // Delete Button
                                createElement('button', {
                                    attrs: {
                                        props: { class: 'delete-button' },
                                        events: { onClick: () => handleDeleteTodo(index) } // Delete the todo
                                    },
                                    children: ['Delete']
                                })
                            ]
                        });
                    }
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
                            props: { id: 'todo-input', type: 'text', placeholder: 'Enter new todo', value: localNewTodo },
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

//page to test dynamic urls(/items/:id)
function ItemsComponent({ path }) {
    const { todo } = store.getState();
    // Extract item ID from the path (e.g., /items/3)
    const itemId = parseInt(path.split('/')[2], 10); // URL format is /items/:id

    // Find the todo item based on itemId
    const selectedTodo = todo[itemId - 1]; // get todo item by index

    // Local state to manage editing
    let localEditedTodo = selectedTodo;

    // Handle input change for editing
    const handleInputChange = (event) => {
        localEditedTodo = event.target.value;
    };

    // Handle saving the edited todo
    const handleSave = () => {
        if (localEditedTodo.trim()) {
            const updatedTodos = [...todo];
            updatedTodos[itemId - 1] = localEditedTodo; // Update the specific todo
            store.setState({ todo: updatedTodos });
            renderApp(); // Re-render after saving
        }
    };

    // Handle deleting the todo and navigate back to the main todo list
    const handleDelete = () => {
        const updatedTodos = todo.filter((_, index) => index !== itemId - 1); // Remove the selected todo
        store.setState({ todo: updatedTodos });
        renderApp(); // Re-render after deleting

        // Navigate back to the main todo list
        router.navigate('/todo'); // Assuming your main todo component is at /todos
    };

    return createElement('div', {
        children: [
            createElement('h2', {
                children: [`Todo Item`]
            }),
            createElement('p', {
                children: [`Todo: ${selectedTodo || 'No item found'}`]
            }),
            selectedTodo && createElement('div', {
                children: [
                    // Input field to edit the todo
                    createElement('input', {
                        attrs: {
                            props: { type: 'text', value: localEditedTodo },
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

//main component(Home PAge)

export function App({ path, queryParams }) {
    // Get the current state from the store
    const { count, todo } = store.getState();
    console.log(count)
    // Extract count from the query string if available
    const urlCount = queryParams.get('count') || count;
    
    return createElement('div', {
        attrs: {
            props: { id:"main-app", class: 'any yoo', style: 'background-color: lightblue;' } // Main container
        },
        children: [
            // Navigation Buttons
            createElement('div', {
                attrs: {
                    props: { id: 'navigation', class: "nav"}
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
                        children: 'Cats Facts'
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
                        children: ['Welcome to my App']
                    }),
                    createElement('div', {
                        children: [
                            createElement('h1', {
                                attrs: {
                                    props: { id: 'h1', class: "hui" },
                                    events: {} // No events for this element
                                },
                                children: [`Count: ${urlCount}`] // Display the current count (from URL or state)
                            }),
                            Button({
                                id: 'increment-button',
                                onClick: () => {
                                    const newCount = store.getState().count + 2;
                                    store.setState({ count: newCount }); // Update the global state using store
                                    router.navigate(`/?count=${newCount}`); // Sync the state with URL
                                },
                                children: 'Increment'
                            })
                            
                        ]
                    }),
                    Button({
                        id: 'reset-button',
                        onClick: () => {
                            store.setState({ count: 0 }); // Reset the counter to 0 using store
                            router.navigate('/?count=0'); // Sync the reset state with URL
                        },
                        children: 'Reset Counter'
                    })
                ]
            }),
          
        ]
    });
}
//test HTTP
export function CatFactComponent() {
    // Function to fetch the cat fact and update the global state
    const fetchCatFact = async () => {
        try {
            const data = await HttpClient.get('https://catfact.ninja/fact');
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




//TEST 

// TestComponent.js

// LifecycleComponent.js
// TestComponent.js

// TestComponent.js
export function TestUnmount() {
    // Get the current state from the store
    const { textContent } = store.getState();
    console.log('Current text content:', textContent);

    // Function to toggle text content
    const handleToggle = () => {
        console.log('Toggle clicked');
        // Update the state in the store
        store.setState({ textContent: textContent === 'Hello World' ? 'Goodbye World' : 'Hello World' });
        
        // Trigger re-render to apply changes
        renderApp(); // Ensure this correctly re-renders the application
    };

    return createElement('div', {
        attrs: { props: { id: 'test-unmount' } },
        children: [
            createElement('button', {
                attrs: {
                    props: { id: 'toggle-button' },
                    events: { onClick: handleToggle }
                },
                children: ['Toggle Text']
            }),
            createElement('div', {
                attrs: { props: { id: 'text-node' } },
                children: [textContent] // This will be a text node
            })
        ]
    });
}
export function TestComponent() {
    // Example array of 10k items
    const largeOptionsArray = Array.from({ length: 10000 }, (_, i) => `Option ${i + 1}`);
     console.log(largeOptionsArray, "large")
    return createElement('div', {
        attrs: { props: { id: 'test-component' } },
        children: [
            createElement('h2', { children: ['Test Component'] }),
            createElement('p', { children: ['This is a test component.'] }),
            
            // Integrate LazyDropdown here
            LazyDropdown({ options: largeOptionsArray })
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
