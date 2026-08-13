import { TestBed } from '@angular/core/testing';

import { TaskStatus } from '../models/task.model';
import { TaskService } from './task';

describe('TaskService', () => {
  let service: TaskService;

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({});
    service = TestBed.inject(TaskService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('adds a new task with the provided values', () => {
    const before = service.getTasks().length;

    const created = service.addTask({
      title: 'Write docs',
      description: 'Document the API',
      status: TaskStatus.New,
    });

    expect(service.getTasks().length).toBe(before + 1);
    expect(created.title).toBe('Write docs');
    expect(created.status).toBe(TaskStatus.New);
    expect(service.getTasks()[0].id).toBe(created.id);
  });

  it('updates an existing task', () => {
    const created = service.addTask({
      title: 'Original',
      description: '',
      status: TaskStatus.New,
    });

    service.updateTask(created.id, {
      title: 'Updated title',
      description: 'New description',
      status: TaskStatus.InProgress,
    });

    const updated = service.getTasks().find((task) => task.id === created.id);
    expect(updated?.title).toBe('Updated title');
    expect(updated?.description).toBe('New description');
    expect(updated?.status).toBe(TaskStatus.InProgress);
  });

  it('updates only the status of a task via updateStatus', () => {
    const created = service.addTask({
      title: 'Task',
      description: '',
      status: TaskStatus.New,
    });

    service.updateStatus(created.id, TaskStatus.Verified);

    const updated = service.getTasks().find((task) => task.id === created.id);
    expect(updated?.status).toBe(TaskStatus.Verified);
    expect(updated?.title).toBe('Task');
  });

  it('deletes a task by id', () => {
    const created = service.addTask({
      title: 'Temporary',
      description: '',
      status: TaskStatus.New,
    });
    const before = service.getTasks().length;

    service.deleteTask(created.id);

    expect(service.getTasks().length).toBe(before - 1);
    expect(service.getTasks().some((task) => task.id === created.id)).toBe(false);
  });

  it('persists tasks to localStorage', () => {
    service.addTask({ title: 'Persisted task', description: '', status: TaskStatus.New });

    const raw = localStorage.getItem('todo-app.tasks');
    expect(raw).toBeTruthy();
    const parsed = JSON.parse(raw!);
    expect(parsed.some((task: { title: string }) => task.title === 'Persisted task')).toBe(true);
  });
});
