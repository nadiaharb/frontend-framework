import { setRootComponent } from "pmk-nh-framework/src/eventSystem/renderApp"
import { renderApp } from "pmk-nh-framework/src/eventSystem/renderApp"
import { Router } from "pmk-nh-framework/src/core/router"
import { store } from "pmk-nh-framework/src/core/stateManager"
import { routes } from "./router"
import { App } from "./components"
import {SetAppStore} from './store'
//it like useState in React //those values will be saved in local storage
SetAppStore()

// Initialize the router
export const router = new Router(routes);

setRootComponent(App);
//re-render on state update(for example new item added to todo list)
store.subscribe(() => {
    renderApp();
    // Ensure the current route is re-rendered
    router.handleRouteChange();
  });
  // Trigger the first render
  renderApp();
