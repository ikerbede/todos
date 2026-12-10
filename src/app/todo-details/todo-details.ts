import { DatePipe } from '@angular/common';
import { Component, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TaskStatus } from '../data-access/task';
import { TodosStore } from '../data-access/todos.store';
import { TodoStatus } from '../todo-status/todo-status';

@Component({
  selector: 'app-todo-details',
  imports: [DatePipe, RouterLink, TodoStatus, RouterLink],
  styleUrl: './todo-details.scss',
  templateUrl: './todo-details.html',
})
export class TodoDetails {
  private readonly _todosStore = inject(TodosStore);

  readonly taskId = input.required<string>();

  readonly taskQuery = this._todosStore.getTodoDetails(this.taskId);
  private readonly _updateTodoQuery = this._todosStore.updateTodoQuery(this.taskId);

  readonly taskStatusEnum = TaskStatus;

  updateTask(): void {
    const task = this.taskQuery.data();
    if (task) {
      this._updateTodoQuery.mutate(task.status);
    }
  }
}
