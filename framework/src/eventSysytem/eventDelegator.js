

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
