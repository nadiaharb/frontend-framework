declare module 'pmk-nh-framework' {
    export function createElement(...args: any[]): any;
    export function setRootComponent(...args: any[]): any;
    export function renderApp(...args: any[]): any;
    export class Router {
        constructor(routes: Record<string, any>);
        navigate(path: string): void;
    }
    export const store: any;
    export function initializeStore(initialState: any): void;
    export const Button: any;
    export const HttpClient: any;
    export const LazyDropdown: any;
    // Add other exports as needed
}
