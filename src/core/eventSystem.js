import { createElement } from "./dom";
import { render } from "./dom";
import { diff } from "./dom";
import { App } from "../test";


//this function used for initial render 
export function mount($node, $target) {
    // $node is the new element to be mounted
    // $target is the current root element
    $target.innerHTML = '';  // Clear the content of the target element
    $target.appendChild($node); // Append the new node to the root element
    return $node;  // Return the newly mounted node
}


export function unmount(vNode) {
    console.log("Unmounting", vNode);

    if (!vNode) return;

    // Check if the node has children and recursively unmount them
    if (vNode.children && Array.isArray(vNode.children)) {
        console.log("Unmounting children");
        vNode.children.forEach(child => {
            unmount(child);
        });
    }

    // Remove event listeners if present
    if (vNode.attrs && vNode.attrs.events) {
        const $el = document.getElementById(vNode.attrs.props?.id);
        if ($el) {
            Object.entries(vNode.attrs.events).forEach(([eventType, handler]) => {
                const event = eventType.replace(/^on/, '').toLowerCase();
                console.log(`Removing event listener: ${event}`);
                $el.removeEventListener(event, handler);
            });
        }
    }

    // Remove the DOM node itself if it exists
    const $node = document.getElementById(vNode.attrs?.props?.id);
    if ($node && $node.parentNode) {
        console.log("Removing node from DOM");
        $node.parentNode.removeChild($node);
    } else {
        console.log("Node not found or already removed");
    }
}



// Render the app to the DOM
let currentVNode = null; // Current Virtual DOM



// Main render function
//rendering or re-rendering the application’s user interface based on changes in the virtual DOM and the current URL
export function renderApp() {
    //console.log("rendering", currentVNode);

    let $rootEl = document.getElementById("app");
    if (!$rootEl) {
        console.error("Root element not found.");
        return;
    }

    // Get the current URL path and query parameters
    const path = window.location.pathname || '/';
    const queryParams = new URLSearchParams(window.location.search);

    // Create a new virtual DOM node with parameters
    const newVNode = App({ path, queryParams });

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






 // Event Delegator Function
 //It attaches event listeners (click, input, submit) 
 //to a root element and delegates events to find and execute the
 // appropriate event handlers defined on child elements. AS PER SPEC
 export function createEventDelegator(rootEl) {
    // Define event types you want to handle
    const events = ['click', 'input', 'submit']; // Add more events as needed

    // Register event listeners for each event type
    events.forEach(eventType => {
        rootEl.addEventListener(eventType, handleEvent);
    });

    function handleEvent(event) {
        let target = event.target;
        
        // Traverse up to find an element with an event handler
        while (target) {
            const handler = target[`on${event.type}`];
            if (handler) {
                // Execute the event handler
                handler(event);
                
                // Optionally, prevent default behavior or stop propagation
                if (event.defaultPrevented) return;

                // Stop further event propagation
                event.stopPropagation();
                return;
            }
            target = target.parentNode; // Move up to the parent element
        }
    }
}
