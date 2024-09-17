

export function unmount(vNode) {
    console.log("Unmounting")
    // Check if the virtual node exists
    if (!vNode) return;

    // If the node has children, recursively unmount them
    if (vNode.attrs && vNode.attrs.children && Array.isArray(vNode.attrs.children)) {
        vNode.attrs.children.forEach(child => {
            unmount(child);  // Unmount each child node recursively
        });
    }

    // If the node has event listeners, remove them
    if (vNode.attrs && vNode.attrs.events) {
        const $el = document.getElementById(vNode.attrs.props?.id);
        if ($el) {
            Object.entries(vNode.attrs.events).forEach(([eventType, handler]) => {
                const event = eventType.replace(/^on/, '').toLowerCase();
                $el.removeEventListener(event, handler);  // Remove the attached event listener
            });
        }
    }

    // Finally, remove the DOM node itself if it exists
    const $node = document.getElementById(vNode.attrs.props?.id);
    if ($node && $node.parentNode) {
        $node.parentNode.removeChild($node);
    }
}
