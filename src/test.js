import {createElement} from "./core/dom"
import { render } from "./core/dom"
import { mount } from "./core/eventSystem"
import { diff } from "./core/dom"
import { renderApp } from "./core/eventSystem"
import { Router } from "./core/router"
import {store} from "./core/stateManager"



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

function TodoComponent() {
    const { todo } = store.getState();
    let newTodo = '';
  
    const handleInputChange = (event) => {
      newTodo = event.target.value;
    };
  
    const handleSubmit = (event) => {
      event.preventDefault();
      store.setState({ todo: [...todo, newTodo] });
      console.log(store);
      newTodo = ''; // Clear the input field
    };

    // Handle item click to navigate
    const handleItemClick = (itemId) => {
        router.navigate(`/items/${itemId}`);
    };
  
    return createElement('div', {
      attrs: {
        props: { id: 'about' }
      },
      children: [
        createElement('h2', {
          attrs: {
            props: { id: 'about-header' }
          },
          children: ['TODO Page']
        }),
        createElement('div', {
          attrs: {
            props: { id: 'todo-list' }
          },
          children: todo.map((item, index) =>
            createElement('p', {
              attrs: {
                props: { class: 'todo-item' },
                events: {
                  onClick: () => handleItemClick(index + 1) // 1-based index for item ID
                }
              },
              children: [item]
            })
          )
        }),
        createElement('form', {
          attrs: {
            props: { id: 'todo-form' },
            events: {
              onSubmit: handleSubmit
            }
          },
          children: [
            createElement('input', {
              attrs: {
                props: { id: 'todo-input', type: 'text', placeholder: 'Enter new todo' },
                events: {
                  onInput: handleInputChange
                }
              }
            }),
            createElement('button', {
              attrs: {
                props: { type: 'submit' }
              },
              children: ['Submit']
            })
          ]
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
function ItemsComponent({ path, queryParams, hash }) {
    const { todo } = store.getState();
    console.log("items")
    // Extract item ID from the path (e.g., /items/3)
    const itemId = parseInt(path.split('/')[2], 10); // URL format is /items/:id

    // Find the todo item based on itemId
    const selectedTodo = todo[itemId - 1]; //get todo item  index

    return createElement('div', {
        children: [
            createElement('h2', {
                children: [`Item ${itemId}`]
            }),
            createElement('p', {
                children: [`Todo: ${selectedTodo || 'No item found'}`]
            })
        ]
    });
}



//routes
const routes = {
    '/': App,
    '/todo': TodoComponent,
    '/items/:id': ItemsComponent,
    '/404': NotFoundComponent
  };
  
  // Initialize the router
  const router = new Router(routes);

//main component(Home PAge)

export function App({ path, queryParams }) {
    // Get the current state from the store
    const { count, todo } = store.getState();

    // Extract count from the query string if available
    const urlCount = queryParams.get('count') || count;

    return createElement('div', {
        attrs: {
            props: { id: 'app', class: 'any', style: 'background-color: lightblue;' } // Main container
        },
        children: [
            // Navigation Buttons
            createElement('div', {
                attrs: {
                    props: { id: 'navigation' }
                },
                children: [
                    createElement('button', {
                        attrs: {
                            props: { id: 'home-button' },
                            events: {
                                onClick: () => router.navigate('/')
                            }
                        },
                        children: ['Home']
                    }),
                    createElement('button', {
                        attrs: {
                            props: { id: 'about-button' },
                            events: {
                                onClick: () => router.navigate('/todo')
                            }
                        },
                        children: ['Todo']
                    }),
                    createElement('button', {
                        attrs: {
                            props: { id: 'contact-button' },
                            events: {
                                onClick: () => router.navigate('/contact')
                            }
                        },
                        children: ['Contact']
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
                            createElement('button', {
                                attrs: {
                                    props: { id: 'increment-button' }, // Unique id for button
                                    events: {
                                        onClick: () => {
                                            const newCount = store.getState().count + 2;
                                            store.setState({ count: newCount }); // Update the global state using store
                                            router.navigate(`/?count=${newCount}`); // Sync the state with URL
                                        }
                                    }
                                },
                                children: ['Increment']
                            })
                        ]
                    }),
                    createElement('button', {
                        attrs: {
                            props: { id: 'reset-button' },
                            events: {
                                onClick: () => {
                                    store.setState({ count: 0 }); // Reset the counter to 0 using store
                                    router.navigate('/?count=0'); // Sync the reset state with URL
                                }
                            }
                        },
                        children: ['Reset Counter']
                    })
                ]
            }),
          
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
