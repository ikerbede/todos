import { Component, inject, signal } from '@angular/core';
import { form, FormField, FormRoot, minLength, required } from '@angular/forms/signals';
import { TaskCreate, TaskStatus } from '../data-access/task';
import { TodosStore } from '../data-access/todos.store';

@Component({
  selector: 'app-todo-form',
  imports: [FormRoot, FormField],
  templateUrl: './todo-form.html',
  styleUrl: './todo-form.scss',
})
export class TodoForm {
  private readonly _todosStore = inject(TodosStore);

  readonly taskModel = signal({ title: '', description: '' });

  readonly taskForm = form(this.taskModel, (schemaPath) => {
    required(schemaPath.title);
    minLength(schemaPath.title, 3, {
      message: 'Le titre de la tâche doit comporter au moins 3 caractères',
    });
  });

  private readonly _createTodoQuery = this._todosStore.createTodoQuery();

  onSubmit(event: Event): void {
    event.preventDefault();

    if (this.taskForm().valid()) {
      const taskCreate: TaskCreate = {
        title: this.taskModel().title,
        description: this.taskModel().description,
        status: TaskStatus.NotStarted,
        createdAt: new Date(Date.now()),
      };
      this._createTodoQuery.mutate(taskCreate);
      this.taskForm().reset();
    } else {
      console.error('Form is invalid');
    }
  }
}
