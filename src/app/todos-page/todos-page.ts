import { Component, inject, signal } from '@angular/core';
import { TaskStatus } from '../data-access/task';
import { Filters } from '../filters/filters';
import { TodoForm } from '../todo-form/todo-form';
import { TodoList } from '../todo-list/todo-list';
import { TodosStore } from '../data-access/todos.store';

@Component({
  selector: 'app-todos-page',
  imports: [Filters, TodoList, TodoForm],
  styleUrl: './todos-page.scss',
  templateUrl: './todos-page.html',
})
export class TodosPage {
  private readonly _todosStore = inject(TodosStore);

  private readonly _selectedStatus = signal<TaskStatus | undefined>(undefined);

  readonly todosQuery = this._todosStore.getTodosQuery(this._selectedStatus);

  filterTasks(status?: TaskStatus): void {
    this._selectedStatus.set(status);
  }
}
