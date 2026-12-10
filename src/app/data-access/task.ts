export enum TaskStatus {
  NotStarted = 'NOT_STARTED',
  InProgress = 'IN_PROGRESS',
  Completed = 'COMPLETED',
}

export type Task = {
  id: string;
  title: string;
  description: string;
  status: TaskStatus;
  createdAt: Date;
  startedAt: Date | null;
  completedAt: Date | null;
};

export type TaskCreate = Omit<Task, 'id' | 'startedAt' | 'completedAt'>;
export type TaskUpdate = Pick<Task, 'status' | 'startedAt'> | Pick<Task, 'status' | 'completedAt'>;
export type TaskPreUpdate = Pick<Task, 'id' | 'status'>;
