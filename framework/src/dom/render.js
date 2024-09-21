
//here we call renderElem if node type is element, 
//and if its type text we just return real DOM of that type
//There are 4 node types but i used only 2. We can add all of them if needed.
// 17-09 added support for all Node use cases. This is a placeholder until any potentially more efficient logic is applied to alleviate any potential concerns.
export function render(vNode) {
    // Handle null or undefined virtual nodes
    if (!vNode) {
        return document.createTextNode(''); // Return an empty text node for null/undefined
    }

    // Handle text nodes (strings)
    if (typeof vNode === 'string') {
        return document.createTextNode(vNode); // Create and return a text node
    }

    if (vNode.tagName === 'TEXT_NODE' && vNode.textContent) {
        return document.createTextNode(vNode.textContent); // Handle explicit text node
    }

    // Handle virtual DOM elements (which are represented as objects)
    if (typeof vNode === 'object' && vNode.tagName) {
        return renderElem(vNode); // Render virtual DOM elements
    }

    // Fallback for unsupported types
    console.warn('Unsupported vNode type:', vNode);
    return document.createTextNode(''); // Fallback to an empty text node
}


//creates and returns a real DOM element based on the provided virtual DOM description
//so we can see it on the page.(virtual DOM we can for example console.log but it never rendered on page)
//so this function will return a real DOM based on provided virtual one
export function renderElem({ tagName, attrs = {}, children = [] }) {
    if (!tagName) return document.createTextNode(''); // Handle case where tagName is missing

    const $el = document.createElement(tagName);

    // Separate attributes into props and events
    const { props = {}, events = {} } = attrs;

    // Set properties and attributes (props)
    for (const [key, value] of Object.entries(props)) {
        if (key in $el) {
            $el[key] = value;
        } else {
            $el.setAttribute(key, value);
        }
    }

    // Set event listeners (events)
    for (const [key, value] of Object.entries(events)) {
        if (key.startsWith('on')) {
            const eventType = key.substring(2).toLowerCase();
            $el.addEventListener(eventType, value);
        } else { // likely unnecessary
            $el.setAttribute(key, value);
        }
    }

    // Set children
    for (const child of children) {
        const $child = render(child);
        $el.appendChild($child);
    }

    return $el;
}