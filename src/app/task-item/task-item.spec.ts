import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Task, TaskStatus } from '../models/task.model';
import { TaskItem } from './task-item';

describe('TaskItem', () => {
  let component: TaskItem;
  let fixture: ComponentFixture<TaskItem>;

  const sampleTask: Task = {
    id: '1',
    title: 'Sample task',
    description: 'Sample description',
    status: TaskStatus.New,
    createdAt: Date.now(),
    updatedAt: Date.now(),
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TaskItem],
    }).compileComponents();

    fixture = TestBed.createComponent(TaskItem);
    component = fixture.componentInstance;
    component.task = sampleTask;
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('renders the task title and description', () => {
    const el: HTMLElement = fixture.nativeElement;
    expect(el.querySelector('.task-card__title')?.textContent).toContain('Sample task');
    expect(el.querySelector('.task-card__description')?.textContent).toContain(
      'Sample description',
    );
  });

  it('emits edit with the task when the edit button is clicked', () => {
    const emitted: Task[] = [];
    component.edit.subscribe((task) => emitted.push(task));

    const button = fixture.nativeElement.querySelector('.btn--secondary') as HTMLButtonElement;
    button.click();

    expect(emitted).toEqual([sampleTask]);
  });

  it('emits delete with the task when the delete button is clicked', () => {
    const emitted: Task[] = [];
    component.delete.subscribe((task) => emitted.push(task));

    const button = fixture.nativeElement.querySelector('.btn--danger') as HTMLButtonElement;
    button.click();

    expect(emitted).toEqual([sampleTask]);
  });

  it('emits statusChange when a new status is selected', () => {
    const emitted: { task: Task; status: TaskStatus }[] = [];
    component.statusChange.subscribe((change) => emitted.push(change));

    const select = fixture.nativeElement.querySelector('select') as HTMLSelectElement;
    select.value = TaskStatus.Completed;
    select.dispatchEvent(new Event('change'));

    expect(emitted).toEqual([{ task: sampleTask, status: TaskStatus.Completed }]);
  });
});
