import { Store } from "../core/stateManager";
import { createElement } from "../dom/createElem";
import { renderApp } from "../eventSystem/renderApp";
import { store } from "../core/stateManager";

export function LazyDropdown({ options, visibleOptions = 20 }) {
    // Get the current state from the store
    const { startIndex, endIndex } = store.getState();

    // Handle the scroll event to load more options dynamically
    const handleScroll = (event) => {
        const dropdown = event.target;
        const scrollPosition = dropdown.scrollTop;
        const dropdownHeight = dropdown.clientHeight;
        const totalHeight = dropdown.scrollHeight;

        // Check if the user has scrolled to the bottom
        if (scrollPosition + dropdownHeight >= totalHeight) {
            const newEndIndex = Math.min(endIndex + visibleOptions, options.length);
            const newStartIndex = Math.max(0, newEndIndex - visibleOptions);
            if (newEndIndex > endIndex) {
                // Update the indices in the global store
                store.setState({ startIndex: newStartIndex, endIndex: newEndIndex });
                // Trigger re-render after updating the state
                renderApp();
            }
        }

        // Check if the user has scrolled to the top
        if (scrollPosition === 0) {
            const newStartIndex = Math.max(startIndex - visibleOptions, 0);
            const newEndIndex = Math.min(newStartIndex + visibleOptions, options.length);
            if (newStartIndex < startIndex) {
                // Update the indices in the global store
                store.setState({ startIndex: newStartIndex, endIndex: newEndIndex });
                // Trigger re-render after updating the state
                renderApp();
            }
        }
    };

    // Render the visible subset of options from the store
    const visibleOptionsList = options.slice(startIndex, endIndex);

    return createElement('div', {
        attrs: {
            props: {
                class: 'lazy-dropdown',
                style: 'height: 200px; overflow-y: auto; border: 1px solid #ccc;' // Apply styles directly in the props attribute
            },
            events: { onScroll: handleScroll } // Attach the scroll handler
        },
        children: visibleOptionsList.map(option => {
            return createElement('div', {
                attrs: {
                    props: {
                        class: 'dropdown-option',
                        style: 'padding: 5px;' // Apply styles directly in the props attribute
                    }
                },
                children: [option]
            });
        })
    });
}
