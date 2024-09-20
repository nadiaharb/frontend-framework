console.log("hello world")
import { setRootComponent } from "pmk-nh-framework/src/eventSysytem/renderApp"
import { renderApp } from "pmk-nh-framework/src/eventSysytem/renderApp"
import { Router } from "pmk-nh-framework/src/core/router"
import { store } from "pmk-nh-framework/src/core/stateManager"
import { routes } from "./router"
import { App } from "./components"
//console.log(Router)
// Initialize the router
export const router = new Router(routes);
console.log(App)
setRootComponent(App);
//re-render on state update(for example new item added to todo list)
store.subscribe(() => {
    renderApp();
    // Ensure the current route is re-rendered
    router.handleRouteChange();
  });
  // Trigger the first render
  renderApp();
