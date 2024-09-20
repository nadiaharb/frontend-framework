import { App } from './components';
import { TodoComponent } from './components';
import { ItemsComponent } from './components';
import { CatFactComponent } from './components';
import { NotFoundComponent } from './components';
import { TestComponent } from './components';



//routes
export const routes = {
    '/': App,
    '/todo': TodoComponent,
    '/items/:id': ItemsComponent,
    '/404': NotFoundComponent,
    '/cats': CatFactComponent,
    '/test':TestComponent,
  };