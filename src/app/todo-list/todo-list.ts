import { Component, input } from '@angular/core';
import { Task } from '../data-access/task';
import { TodoListItem } from '../todo-list-item/todo-list-item';

@Component({
  selector: 'app-todo-list',
  imports: [TodoListItem],
  templateUrl: './todo-list.html',
  styleUrl: './todo-list.scss',
})
export class TodoList {
  readonly tasks = input<Task[]>([]);
}
