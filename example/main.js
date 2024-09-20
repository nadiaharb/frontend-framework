console.log("hello world")
import { renderApp } from 'pmk-nh-framework'
import { Router } from "pmk-nh-framework"
import {store} from "pmk-nh-framework"
import { routes } from "./src/router"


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
