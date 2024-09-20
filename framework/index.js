import {createElement} from './src/dom/createElem'
import { setRootComponent } from './src/eventSysytem/renderApp'
import { renderApp } from './src/eventSysytem/renderApp'
import { Router } from "./src/core/router"
import {store} from "./src/core/stateManager"
import { initializeStore } from "./src/core/stateManager"
import { Button } from "./src/components/button"
import { HttpClient } from "./src/core/httpClient"
import { LazyDropdown } from "./src/features/lazydrop"