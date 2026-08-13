/**
 * The fixed set of statuses a task can be in, per the application requirements.
 */
export enum TaskStatus {
  New = 'New',
  InProgress = 'In Progress',
  Rejected = 'Rejected',
  Verified = 'Verified',
  Completed = 'Completed',
}

/** Ordered list of statuses, used to populate selects and status pickers. */
export const TASK_STATUSES: TaskStatus[] = [
  TaskStatus.New,
  TaskStatus.InProgress,
  TaskStatus.Rejected,
  TaskStatus.Verified,
  TaskStatus.Completed,
];

export interface Task {
  id: string;
  title: string;
  description: string;
  status: TaskStatus;
  createdAt: number;
  updatedAt: number;
}

/** Shape submitted by the task form for both create and update flows. */
export interface TaskFormValue {
  title: string;
  description: string;
  status: TaskStatus;
}
