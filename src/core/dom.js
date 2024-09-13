import { unmount } from "./eventSystem";
//This is probably the core of the framework
//I recommend to watch this video  >>>> https://dev.to/ycmjason/building-a-simple-virtual-dom-from-scratch-3d05 
//it helped me to understand whats is going on more than a book)))

// It takes a tagName to specify the HTML element type ( 'div', 'span') and an 
//optional object containing attrs (props:(for example id, class,etc) and events(onClick, onSubmit...))
// and children (nested child elements).
// It returns an object representing the virtual DOM structure, including 
//the element type, attributes, and children, 
//which can then be used for rendering or updating the actual DOM.
export  function createElement(tagName, {attrs={},children=[]}={}){
   // console.log(tagName, attrs, children, "create")
    return {
        tagName,
        attrs,
        children,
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


//here we call renderElem if node type is element, 
//and if its type text we just return real DOM of that type
//There are 4 node types but i used only 2. We can add all of them if needed.
export function render(vNode) {
    // Handle null or undefined virtual nodes
    if (vNode === null || vNode === undefined) {
        return document.createTextNode(''); // Return an empty text node for null/undefined
    }

    // Handle text nodes (strings)
    if (typeof vNode === 'string') {
        return document.createTextNode(vNode);
    }

    // Handle normal virtual DOM elements
    return renderElem(vNode);
}



//generates a list of patches(changes) to update 
//the attributes and event listeners of a DOM node based on differences between old and new attributes
//updating class,id ,style, etc.. and onclick, onSubmit, onInput listeners
const diffAttrs = (oldAttrs, newAttrs) => {
    const patches = [];

    const oldProps = oldAttrs.props || {};
    const newProps = newAttrs.props || {};
    const oldEvents = oldAttrs.events || {};
    const newEvents = newAttrs.events || {};

    // Set new props (regular attributes)
    for (const [k, v] of Object.entries(newProps)) {
        patches.push($node => {
            $node.setAttribute(k, v);
            return $node;
        });
    }

    // Remove old props
    for (const k in oldProps) {
        if (!(k in newProps)) {
            patches.push($node => {
                $node.removeAttribute(k);
                return $node;
            });
        }
    }

    // Set new event listeners
    for (const [k, v] of Object.entries(newEvents)) {
        patches.push($node => {
            const eventType = k.toLowerCase(); // The event type, e.g., 'click' for 'onClick'
            if (oldEvents[k]) {
                $node.removeEventListener(eventType, oldEvents[k]); // Remove old event listener
            }
            $node.addEventListener(eventType, v); // Add new event listener
            return $node;
        });
    }

    // Remove old event listeners
    for (const k in oldEvents) {
        if (!(k in newEvents)) {
            patches.push($node => {
                const eventType = k.toLowerCase(); // The event type, e.g., 'click' for 'onClick'
                $node.removeEventListener(eventType, oldEvents[k]); // Remove old event listener
                return $node;
            });
        }
    }

    return $node => {
        for (const patch of patches) {
            patch($node);
        }
    };
};
////compares two lists of virtual children (old and new) and generates a 
//list of patches to update the actual DOM nodes
const diffChildren=(oldVChildren, newVChildren)=>{
    
    const childrenPatches=[]
    for (const [oldChild,newChild] of zip(oldVChildren,newVChildren)){
        childrenPatches.push(diff(oldChild,newChild))
    }
    const additionalPatches=[]
    for(const additionalChild of newVChildren.slice(oldVChildren.length)){
        additionalPatches.push($node =>{
            $node.appendChild(render(additionalChild))
            return $node
        })
    }

   return $parent=>{
          for(const [patch,child] of zip(childrenPatches, $parent.childNodes)){
             patch(child)
          }

          for (const patch of additionalPatches){
            patch($parent)
           }
           return $parent
        
   }

  
}


//compute the differences between an old virtual node (vOldNode) and a new virtual node 
//(vNewNode), and then generate the necessary patches to update the actual DOM.
//so we dont need to re-render the whole page, we re-rendering only whatever changed
export function diff(vOldNode, vNewNode) {
    return $node => {
        // Check if we're at the root element
        const isRootElement = $node.id === 'app';

        // If the new virtual node is undefined, remove the node
        if (vNewNode === undefined) {
            return $node => {
                if (!isRootElement) {
                    // Call unmount for the old node before removing it
                    unmount(vOldNode);
                    $node.remove();
                }
                return undefined;
            };
        }

        // Handle string nodes (text nodes)
        if (typeof vOldNode === 'string' || typeof vNewNode === 'string') {
            if (vOldNode !== vNewNode) {
                return $node => {
                    const $newNode = render(vNewNode);
                    if (!isRootElement) {
                        // Call unmount for the old node before replacing it
                        unmount(vOldNode);
                        $node.replaceWith($newNode);
                    }
                    return isRootElement ? $node : $newNode;
                };
            } else {
                return $node => undefined;
            }
        }

        // Handle cases where node types differ
        if (vOldNode.tagName !== vNewNode.tagName && !isRootElement) {
            return $node => {
                const $newNode = render(vNewNode);
                // Call unmount for the old node before replacing it
                unmount(vOldNode);
                $node.replaceWith($newNode);
                return $newNode;
            };
        }

        // Patch attributes and children
        const patchAttrs = diffAttrs(vOldNode.attrs, vNewNode.attrs);
        const patchChildren = diffChildren(vOldNode.children, vNewNode.children);

        // Apply patches to the existing node without replacing it
        return $node => {
            // Apply attribute patches
            patchAttrs($node);

            // Apply child patches
            patchChildren($node);

            return $node;
        };
    };
}



//utils
//just a helper function
const zip=(xs,ys)=>{
    const zipped=[]
    for(let i=0; i<Math.min(xs.length,ys.length);i++){
        zipped.push([xs[i],ys[i]])
    }
    return zipped
}