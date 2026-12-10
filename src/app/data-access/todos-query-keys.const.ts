import { TaskStatus } from './task';

/* eslint-disable @typescript-eslint/explicit-function-return-type */
export const todoKeyFactory = {
  todoList: (status?: TaskStatus) => (status ? ['todo', 'list', { status }] : ['todo', 'list']),
  todoDetails: (taskId: string) => ['todo', 'details', taskId],
};
