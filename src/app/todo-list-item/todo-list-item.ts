import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Task } from '../data-access/task';
import { TodoStatus } from '../todo-status/todo-status';

@Component({
  selector: 'app-todo-list-item',
  imports: [RouterLink, TodoStatus],
  templateUrl: './todo-list-item.html',
  styleUrl: './todo-list-item.scss',
})
export class TodoListItem {
  readonly task = input.required<Task>();
}
