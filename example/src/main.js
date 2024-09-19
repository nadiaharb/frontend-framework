import { renderApp } from "../framework/src/core/eventSystem"
import { Router } from "../framework/src/core/router"
import {store} from "../framework/src/core/stateManager"
import { routes } from './router';


// Initialize the router
const router = new Router(routes);

//re-render on state update(for example new item added to todo list)
store.subscribe(() => {
    renderApp();
    // Ensure the current route is re-rendered
    router.handleRouteChange();
  });
  // Trigger the first render
  renderApp();