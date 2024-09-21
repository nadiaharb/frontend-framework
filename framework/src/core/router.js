import { render } from "../dom/render";


//manages client-side routing in a single-page application.
// It listens for changes in the URL, updates the displayed
// content based on the current route, 
//and allows navigation between routes. The router also supports handling internal 
//link clicks to change the URL without reloading the page
//Similar to the Router used in React i guess, but ofc super simple version. I think its enough for our framework


export class Router {
    constructor(routes) {
        this.routes = routes;
        window.addEventListener('popstate', this.handleRouteChange.bind(this));
        this.handleRouteChange(); // Initial load
        this.setupLinkListener(); // Add link click listener
    }

    // Handle route changes and update DOM
    handleRouteChange() {
        const path = window.location.pathname || '/';
        const queryParams = this.getQueryParams();
        const routeHandler = this.matchRoute(path);

        if (routeHandler) {
            const content = routeHandler({ path, queryParams });
            const appElement = document.getElementById('app');

            if (appElement) {
                // Clear the current content
                while (appElement.firstChild) {
                    appElement.removeChild(appElement.firstChild);
                }

                // Render and append new content
                const $newContent = render(content);
                appElement.appendChild($newContent);
            } else {
                console.error("Root element with id 'app' not found.");
            }
        } else {
            console.error(`No handler found for path: ${path}`);
        }
    }

    // Match the route with dynamic parameters
    matchRoute(path) {
        for (const route in this.routes) {
            // Convert route pattern to regex
            const regex = new RegExp('^' + route.replace(/:\w+/g, '(\\w+)') + '$');
            const match = path.match(regex);

            if (match) {
                // Extract parameters from the URL
                const params = this.extractParams(route, path);
                return (props) => this.routes[route](props); // Pass route props to handler
            }
        }
        // Return the 404 handler if no route matches
        return this.routes['/404'];
    }

    // Extract parameters from the URL based on route pattern
    extractParams(routePattern, path) {
        const keys = [];
        const regex = new RegExp('^' + routePattern.replace(/:\w+/g, '(\\w+)') + '$');
        const match = path.match(regex);

        if (match) {
            const values = match.slice(1);
            const patternParts = routePattern.split('/');
            patternParts.forEach((part, index) => {
                if (part.startsWith(':')) {
                    keys.push(part.substring(1));
                }
            });

            return keys.reduce((params, key, index) => {
                params[key] = values[index];
                return params;
            }, {});
        }
        return {};
    }

    // Parse query parameters from the URL
    getQueryParams() {
        const queryString = window.location.search.slice(1);
        const params = new URLSearchParams(queryString);
        return params; // Returns a URLSearchParams object
    }

    navigate(path) {
        window.history.pushState({}, '', path); // Update the URL without reloading
        this.handleRouteChange(); // Handle the route change
    }

    setupLinkListener() {
        document.body.addEventListener('click', (event) => {
            if (event.target.tagName === 'A' && event.target.getAttribute('href').startsWith('/')) {
                event.preventDefault(); // Prevent the default full-page reload
                const path = event.target.getAttribute('href');
                this.navigate(path); // Use router's navigate method
            }
        });
    }
}



