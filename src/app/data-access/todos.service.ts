import { inject, Service } from '@angular/core';
import { Task, TaskCreate, TaskStatus, TaskUpdate } from './task';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

const API_BASE_URL = 'http://localhost:3000';

@Service()
export class TodosApiService {
  private readonly _http = inject(HttpClient);

  getTodos(status?: TaskStatus): Observable<Task[]> {
    let url = `${API_BASE_URL}/todos`;
    if (status) {
      url += `?status=${status}`;
    }
    return this._http.get<Task[]>(url);
  }

  getTodo(taskId: string): Observable<Task> {
    return this._http.get<Task>(`${API_BASE_URL}/todos/${taskId}`);
  }

  createTodo(todoCreate: TaskCreate): Observable<Task> {
    return this._http.post<Task>(`${API_BASE_URL}/todos`, todoCreate);
  }

  updateTodo(taskId: string, currentStatus: TaskStatus): Observable<Task> {
    let todoUpdate: TaskUpdate;
    if (currentStatus === TaskStatus.NotStarted) {
      todoUpdate = {
        status: TaskStatus.InProgress,
        startedAt: new Date(Date.now()),
      };
    } else {
      todoUpdate = {
        status: TaskStatus.Completed,
        completedAt: new Date(Date.now()),
      };
    }
    return this._http.patch<Task>(`${API_BASE_URL}/todos/${taskId}`, todoUpdate);
  }
}
