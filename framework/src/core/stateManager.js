
//used for managing and sharing the application's state(User Data, Application DAta, global vars, etc)
//in our app example we will keep here todo list array and count(just for testing)
//u can find the sate in browser dev console>>Application>>Local Storage(appState)
//we have methods to getCurrent state, setState(update state),load from local storage and add to local storage
//we also have subscribe and notify methods (so we can update changed data on the page)
// Store.js
export class Store {
  constructor(initialState = {}) {

    // Load state from localStorage if it exists, otherwise use the initialState
    const storedState = this.loadStateFromLocalStorage();
    this.state = storedState ? storedState : initialState;

    this.listeners = [];
  }

  // To get the state
  getState() {
    return this.state;
  }

  // To update the state
  setState(newState) {
    const prevState = getState();
    this.state = { ...this.state, ...newState };

    // Re-render the application
    const oldVNode = renderApp(prevState); // Store old virtual DOM
    const newVNode = renderApp(state); // Generate new virtual DOM

    // Get the actual DOM node where the app is rendered
    const appNode = document.getElementById('app');


    // Apply the diff logic
    const patch = diff(oldVNode, newVNode);
    patch(appNode); // Apply the patches to the real DOM

    this.saveStateToLocalStorage(); // Save the updated state to localStorage
    this.notify(); // Notify listeners that the state has changed
  }

  // To add listeners for state changes
  subscribe(listener) {
    this.listeners.push(listener);
  }

  // Notify listeners when the state changes
  notify() {
    this.listeners.forEach(listener => listener(this.state));
  }

  // Save the current state to localStorage
  saveStateToLocalStorage() {
    try {
      const serializedState = JSON.stringify(this.state);
      localStorage.setItem('appState', serializedState);
    } catch (error) {
      console.error('Error saving state to localStorage:', error);
    }
  }

  // Load the state from localStorage
  loadStateFromLocalStorage() {
    try {
      const serializedState = localStorage.getItem('appState');
      if (serializedState === null) {
        return undefined; // No saved state, use initial state
      }
      return JSON.parse(serializedState); // Parse the saved state from localStorage
    } catch (error) {
      console.error('Error loading state from localStorage:', error);
      return undefined; // In case of error, fall back to initial state
    }
  }

  // Method to reinitialize the store with a new initial state
  reinitialize(newInitialState) {

    this.state = { ...newInitialState };
    this.saveStateToLocalStorage(); // Save the new state to localStorage
    this.notify(); // Notify listeners that the state has changed
  }
}

// Function to reinitialize the store with a custom initial state
export function initializeStore(newInitialState) {

  // Check if the state already exists in localStorage
  const storedState = store.loadStateFromLocalStorage();

  // If there is no stored state, reinitialize with the newInitialState
  if (storedState === null || storedState === undefined) {
    store.reinitialize(newInitialState); // Reinitialize the store
  } else {
    console.log("Using existing state from localStorage");
  }
}


// Create a store instance with an empty initial state
export const store = new Store({});




// Initialize and render the app
//renderApp();
/*
  // Usage
  const store = new Store({ count: 0 });
  store.subscribe((state) => {
    // Rerender components when state changes
    renderApp(state);
  });
  */

// Counter component using state
// Counter component using state
/*
function Counter() {
    // Get the current state
    const { count } = getState(); // This should get the count from the global state

    // Define the component structure using createElement
    return createElement('div', {
        children: [
            createElement('h1', {
                attrs: {
                    props: { id: 'h1' }, // Regular attributes
                    events: {} // No events for this element
                },
                children: [`Count: ${count}`] // Display the current count
            }),
            createElement('button', {
                attrs: {
                    props: {}, // Button does not need specific attributes
                    events: {
                        onClick: () => {
                            const newCount = count + 1;
                            setState({ count: newCount }); // Update the global state
                            console.log(newCount, "NEW Count ON CLICK");
                        }
                    }
                },
                children: ['Increment']
            })
        ]
    });
}

*/


/*
// Global state (no localStorage involved)
let state = {count:0, todo:"get dressed"}; // Initialize state directly

// Get the current state
export function getState() {
    return state;
}

// Update the state and trigger a re-render
export function setState(newState) {
   // console.log("current state", state, "new state", newState);
    state = { ...state, ...newState }; // Update the global state
   // console.log(state, "SETED STATE");
    renderApp(); // Trigger re-render
}
*/