import { unmount } from "../eventSysytem/unmount";
//This is probably the core of the framework
//I recommend to watch this video  >>>> https://dev.to/ycmjason/building-a-simple-virtual-dom-from-scratch-3d05 
//it helped me to understand whats is going on more than a book)))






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
        if (oldProps[k] !== v) {
            patches.push($node => {
                $node.setAttribute(k, v);
                return $node;
            });
        }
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
            const eventType = k.toLowerCase().replace(/^on/, ''); // 'onClick' -> 'click'
            if (oldEvents[k]) {
                $node.removeEventListener(eventType, oldEvents[k]); // Remove old listener
            }
            $node.addEventListener(eventType, v); // Add new listener
            return $node;
        });
    }

    // Remove old event listeners
    for (const k in oldEvents) {
        if (!(k in newEvents)) {
            patches.push($node => {
                const eventType = k.toLowerCase().replace(/^on/, '');
                $node.removeEventListener(eventType, oldEvents[k]); // Remove old event listener
                return $node;
            });
        }
    }

    return $node => {
        for (const patch of patches) {
            patch($node);
        }
        return $node;
    };
};
////compares two lists of virtual children (old and new) and generates a 
//list of patches to update the actual DOM nodes
const diffChildren = (oldVChildren, newVChildren) => {

    const childrenPatches = []
    for (const [oldChild, newChild] of zip(oldVChildren, newVChildren)) {
        childrenPatches.push(diff(oldChild, newChild))
    }
    const additionalPatches = []
    for (const additionalChild of newVChildren.slice(oldVChildren.length)) {
        additionalPatches.push($node => {
            $node.appendChild(render(additionalChild))
            return $node
        })
    }

    return $parent => {
        for (const [patch, child] of zip(childrenPatches, $parent.childNodes)) {
            patch(child)
        }

        for (const patch of additionalPatches) {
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
        if (typeof vOldNode === 'string' || typeof vNewNode === 'string' ||
            // Added logic for TEXT_NODE handling
            vOldNode.tagName === 'TEXT_NODE' || vNewNode.tagName === 'TEXT_NODE') {
            if (vOldNode !== vNewNode) {
                return $node => {
                    const $newNode = render(vNewNode);
                    if (!isRootElement) {
                        unmount(vOldNode);
                        $node.replaceWith($newNode);
                    }
                    return isRootElement ? $node : $newNode;
                };
            } else {
                return $node => undefined;
            }
        }

        // If the tag names differ, replace the whole node
        if (vOldNode.tagName !== vNewNode.tagName && !isRootElement) {
            return $node => {
                const $newNode = render(vNewNode);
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
const zip = (xs, ys) => {
    const zipped = []
    for (let i = 0; i < Math.min(xs.length, ys.length); i++) {
        zipped.push([xs[i], ys[i]])
    }
    return zipped
}