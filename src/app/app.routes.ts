import { Routes } from '@angular/router';
import { TodoDetails } from './todo-details/todo-details';
import { TodosPage } from './todos-page/todos-page';

export const routes: Routes = [
  { path: 'todos/:taskId', component: TodoDetails },
  { path: 'todos', component: TodosPage },
  {
    path: '**',
    redirectTo: 'todos',
  },
];
