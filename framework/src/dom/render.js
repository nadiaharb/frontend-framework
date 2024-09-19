
//here we call renderElem if node type is element, 
//and if its type text we just return real DOM of that type
//There are 4 node types but i used only 2. We can add all of them if needed.
// 17-09 added support for all Node use cases. This is a placeholder until any potentially more efficient logic is applied to alleviate any potential concerns.
export function render(vNode) {
    if (!vNode) {
        return document.createTextNode(''); // Handle null or undefined nodes
    }

    switch (vNode.nodeType) {
        case Node.ELEMENT_NODE: // 1
            return renderElem(vNode); // Your existing renderElem logic for elements

        case Node.TEXT_NODE: // 3
            return document.createTextNode(vNode.nodeValue); // Create text node

        case Node.CDATA_SECTION_NODE: // 4 (XML only)
            return document.createCDATASection(vNode.nodeValue); // Create CDATA section

        case Node.COMMENT_NODE: // 8
            return document.createComment(vNode.nodeValue); // Create comment node

        case Node.DOCUMENT_FRAGMENT_NODE: // 11
            return document.createDocumentFragment(); // Create document fragment

        case Node.DOCUMENT_NODE: // 9
            return document.implementation.createDocument('', '', null); // Create new document

        case Node.DOCUMENT_TYPE_NODE: // 10
            return document.implementation.createDocumentType('html', '', ''); // Create <!DOCTYPE> declaration

        default:
            console.warn(`Unknown vNode type: ${vNode.nodeType}`);
            return document.createTextNode(''); // Fallback for unknown nodes
    }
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
            $el.addEventListener(key.substring(2).toLowerCase(), value);
        } else {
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