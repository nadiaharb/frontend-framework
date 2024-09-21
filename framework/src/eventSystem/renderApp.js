import { render } from "../dom/render";
import { diff } from "../dom/diff";
//import { App } from "../test";
import { mount } from '../eventSystem/mount'
import { createEventDelegator } from "./eventDelegator";

// Render the app to the DOM
let currentVNode = null; // Current Virtual DOM



// Main render function
//rendering or re-rendering the application’s user interface based on changes in the virtual DOM and the current URL
let rootComponent = null; // Variable to hold the user-defined root component

// Function to set the root component
export function setRootComponent(component) {
    rootComponent = component;
}

// Main render function
export function renderApp() {
    let $rootEl = document.getElementById("app");
    if (!$rootEl) {
        console.error("Root element not found.");
        return;
    }

    if (!rootComponent) {
        console.error("Root component is not defined.");
        return;
    }

    // Get the current URL path and query parameters
    const path = window.location.pathname || '/';
    const queryParams = new URLSearchParams(window.location.search);

    // Create a new virtual DOM node with parameters
    const newVNode = rootComponent({ path, queryParams });

    if (currentVNode) {
        console.log("Updating existing virtual DOM");

        const patch = diff(currentVNode, newVNode);
        if (typeof patch === 'function') {
            $rootEl = patch($rootEl);
        } else {
            console.error("Patch function is not defined.");
        }
        currentVNode = newVNode;
    } else {
        console.log("Initial render");

        const $app = render(newVNode);
        $rootEl = mount($app, document.getElementById("app"));
        currentVNode = newVNode;
        // Create the event delegator after the initial render
        createEventDelegator($rootEl);
    }
}