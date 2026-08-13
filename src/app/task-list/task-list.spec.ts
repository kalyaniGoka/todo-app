import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Task, TaskStatus } from '../models/task.model';
import { TaskList } from './task-list';

describe('TaskList', () => {
  let component: TaskList;
  let fixture: ComponentFixture<TaskList>;

  const tasks: Task[] = [
    {
      id: '1',
      title: 'First task',
      description: '',
      status: TaskStatus.New,
      createdAt: Date.now(),
      updatedAt: Date.now(),
    },
    {
      id: '2',
      title: 'Second task',
      description: '',
      status: TaskStatus.Completed,
      createdAt: Date.now(),
      updatedAt: Date.now(),
    },
  ];

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TaskList],
    }).compileComponents();

    fixture = TestBed.createComponent(TaskList);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('shows the empty message when there are no tasks', async () => {
    fixture.componentRef.setInput('tasks', []);
    fixture.detectChanges();
    await fixture.whenStable();

    const el: HTMLElement = fixture.nativeElement;
    expect(el.querySelector('.task-list__empty')?.textContent).toContain('No tasks yet');
    expect(el.querySelectorAll('app-task-item').length).toBe(0);
  });

  it('renders one app-task-item per task', async () => {
    fixture.componentRef.setInput('tasks', tasks);
    fixture.detectChanges();
    await fixture.whenStable();

    const el: HTMLElement = fixture.nativeElement;
    expect(el.querySelectorAll('app-task-item').length).toBe(2);
  });

  it('forwards delete events from a task item', async () => {
    fixture.componentRef.setInput('tasks', tasks);
    fixture.detectChanges();
    await fixture.whenStable();

    const emitted: Task[] = [];
    component.delete.subscribe((task) => emitted.push(task));

    const deleteButton = fixture.nativeElement.querySelector(
      '.btn--danger',
    ) as HTMLButtonElement;
    deleteButton.click();

    expect(emitted).toEqual([tasks[0]]);
  });
});
