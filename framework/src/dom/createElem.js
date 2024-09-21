// It takes a tagName to specify the HTML element type ( 'div', 'span') and an 
//optional object containing attrs (props:(for example id, class,etc) and events(onClick, onSubmit...))
// and children (nested child elements).
// It returns an object representing the virtual DOM structure, including 
//the element type, attributes, and children, 
//which can then be used for rendering or updating the actual DOM.
export function createElement(tagName, { attrs = {}, events = {}, children = [] } = {}) {
    // Normalize children so that strings and numbers are wrapped as text nodes
    if (!Array.isArray(children)) {
        children = [children]; // Wrap single child in an array
    }

    children = children.map(child =>
        typeof child === 'string' || typeof child === 'number'
            ? createTextElement(child) // If the child is a string or number, wrap it
            : child
    );

    // Return the virtual DOM structure
    return {
        tagName,
        attrs: processAttributes(attrs),
        events,
        children,
    };
}

// Helper function to create text nodes
function createTextElement(text) {
    return {
        tagName: 'TEXT_NODE',
        textContent: String(text),
    };
}

// Helper function to handle attributes normalization (e.g., merging class names)
function processAttributes(attrs) {
    const processedAttrs = { ...attrs };

    // Handle 'class' or 'className' merging
    if (attrs.className || attrs.class) {
        processedAttrs.className = [attrs.className, attrs.class].filter(Boolean).join(' ');
        delete processedAttrs.class; // Remove legacy 'class' if it's there
    }

    // Handle 'style' object to string conversion
    if (attrs.style && typeof attrs.style === 'object') {
        processedAttrs.style = Object.entries(attrs.style)
            .map(([key, value]) => `${kebabCase(key)}: ${value}`)
            .join('; ');
    }

    return processedAttrs;
}

// Helper function to convert camelCase to kebab-case for CSS styles
function kebabCase(str) {
    return str.replace(/([a-z])([A-Z])/g, '$1-$2').toLowerCase();
}
