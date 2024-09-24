import { renderApp } from "../eventSystem/renderApp";
import { diff } from "../dom/diff";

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
    const prevState = this.getState();
    this.state = { ...this.state, ...newState };

    // Re-render the application
    const oldVNode = renderApp(prevState); // Store old virtual DOM
    const newVNode = renderApp(this.state); // Generate new virtual DOM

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



