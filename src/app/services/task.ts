import { Injectable, signal } from '@angular/core';
import { Task, TaskFormValue, TaskStatus } from '../models/task.model';

const STORAGE_KEY = 'todo-app.tasks';

/**
 * Seed data so the app isn't empty on first run. Only used when storage has
 * nothing saved yet.
 */
const SEED_TASKS: Task[] = [
  {
    id: crypto.randomUUID(),
    title: 'Design the task board layout',
    description: 'Sketch out the columns and card layout for the to-do board.',
    status: TaskStatus.Completed,
    createdAt: Date.now() - 86_400_000 * 3,
    updatedAt: Date.now() - 86_400_000 * 2,
  },
  {
    id: crypto.randomUUID(),
    title: 'Implement task CRUD operations',
    description: 'Add, edit, delete and list tasks with persistent storage.',
    status: TaskStatus.InProgress,
    createdAt: Date.now() - 86_400_000 * 2,
    updatedAt: Date.now() - 3_600_000,
  },
  {
    id: crypto.randomUUID(),
    title: 'Write unit tests',
    description: 'Cover the task service and the task item / form components.',
    status: TaskStatus.New,
    createdAt: Date.now() - 3_600_000,
    updatedAt: Date.now() - 3_600_000,
  },
];

/**
 * Manages the to-do task collection and persists it to `localStorage` so data
 * survives page refreshes. Falls back to in-memory storage if `localStorage`
 * is unavailable (e.g. disabled by the browser or not present in a test env).
 */
@Injectable({
  providedIn: 'root',
})
export class TaskService {
  private readonly tasksSignal = signal<Task[]>(this.loadInitialTasks());

  /** Read-only, reactive view of all tasks. */
  readonly tasks = this.tasksSignal.asReadonly();

  getTasks(): Task[] {
    return this.tasksSignal();
  }

  addTask(value: TaskFormValue): Task {
    const now = Date.now();
    const newTask: Task = {
      id: crypto.randomUUID(),
      title: value.title.trim(),
      description: value.description.trim(),
      status: value.status,
      createdAt: now,
      updatedAt: now,
    };

    this.tasksSignal.update((tasks) => [newTask, ...tasks]);
    this.persist();
    return newTask;
  }

  updateTask(id: string, value: TaskFormValue): void {
    this.tasksSignal.update((tasks) =>
      tasks.map((task) =>
        task.id === id
          ? {
              ...task,
              title: value.title.trim(),
              description: value.description.trim(),
              status: value.status,
              updatedAt: Date.now(),
            }
          : task,
      ),
    );
    this.persist();
  }

  updateStatus(id: string, status: TaskStatus): void {
    this.tasksSignal.update((tasks) =>
      tasks.map((task) => (task.id === id ? { ...task, status, updatedAt: Date.now() } : task)),
    );
    this.persist();
  }

  deleteTask(id: string): void {
    this.tasksSignal.update((tasks) => tasks.filter((task) => task.id !== id));
    this.persist();
  }

  private loadInitialTasks(): Task[] {
    const storage = this.getStorage();
    if (!storage) {
      return SEED_TASKS;
    }

    try {
      const raw = storage.getItem(STORAGE_KEY);
      if (!raw) {
        return SEED_TASKS;
      }
      const parsed = JSON.parse(raw) as Task[];
      return Array.isArray(parsed) ? parsed : SEED_TASKS;
    } catch {
      return SEED_TASKS;
    }
  }

  private persist(): void {
    const storage = this.getStorage();
    if (!storage) {
      return;
    }

    try {
      storage.setItem(STORAGE_KEY, JSON.stringify(this.tasksSignal()));
    } catch {
      // Storage may be full or unavailable (e.g. private browsing); ignore.
    }
  }

  private getStorage(): Storage | null {
    try {
      return typeof window !== 'undefined' && window.localStorage ? window.localStorage : null;
    } catch {
      return null;
    }
  }
}
