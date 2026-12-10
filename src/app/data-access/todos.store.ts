import { inject, Service, Signal } from '@angular/core';
import {
  CreateMutationResult,
  CreateQueryResult,
  injectMutation,
  injectQuery,
  QueryClient,
} from '@tanstack/angular-query';
import { lastValueFrom } from 'rxjs';
import { Task, TaskCreate, TaskStatus } from './task';
import { todoKeyFactory } from './todos-query-keys.const';
import { TodosApiService } from './todos.service';

@Service()
export class TodosStore {
  private readonly _queryClient = inject(QueryClient);
  private readonly _todosApiService = inject(TodosApiService);

  getTodosQuery(status: Signal<TaskStatus | undefined>): CreateQueryResult<Task[], Error> {
    return injectQuery<Task[]>(() => ({
      queryKey: todoKeyFactory.todoList(status()),
      queryFn: () => lastValueFrom(this._todosApiService.getTodos(status())),
    }));
  }

  getTodoDetails(taskId: Signal<string>): CreateQueryResult<Task, Error> {
    return injectQuery<Task>(() => ({
      queryKey: todoKeyFactory.todoDetails(taskId()),
      queryFn: () => lastValueFrom(this._todosApiService.getTodo(taskId())),
    }));
  }

  createTodoQuery(): CreateMutationResult<Task, Error, TaskCreate, unknown> {
    return injectMutation(() => ({
      mutationFn: (todoCreate: TaskCreate) =>
        lastValueFrom(this._todosApiService.createTodo(todoCreate)),
      onSuccess: (): void => {
        this._queryClient.invalidateQueries({ queryKey: [todoKeyFactory.todoList()], exact: true });
        this._queryClient.invalidateQueries({
          queryKey: [todoKeyFactory.todoList(TaskStatus.NotStarted)],
          exact: true,
        });
      },
    }));
  }

  updateTodoQuery(taskId: Signal<string>): CreateMutationResult<Task, Error, TaskStatus, unknown> {
    return injectMutation(() => ({
      mutationFn: (status: TaskStatus) =>
        lastValueFrom(this._todosApiService.updateTodo(taskId(), status)),
      onSuccess: (): void => {
        this._queryClient.invalidateQueries({ queryKey: [todoKeyFactory.todoList()] });
        this._queryClient.invalidateQueries({ queryKey: [todoKeyFactory.todoDetails(taskId())] });
      },
    }));
  }
}
