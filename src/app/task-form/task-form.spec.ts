import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Task, TaskFormValue, TaskStatus } from '../models/task.model';
import { TaskForm } from './task-form';

describe('TaskForm', () => {
  let component: TaskForm;
  let fixture: ComponentFixture<TaskForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TaskForm],
    }).compileComponents();

    fixture = TestBed.createComponent(TaskForm);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('starts in "add" mode with an empty, invalid form when no task is provided', () => {
    fixture.detectChanges();
    expect(component.isEditMode).toBe(false);
    expect(component.form.valid).toBe(false);
  });

  it('pre-fills the form when a task is provided for editing', () => {
    const task: Task = {
      id: '1',
      title: 'Existing task',
      description: 'Existing description',
      status: TaskStatus.InProgress,
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };

    component.task = task;
    component.ngOnChanges({ task: {} as any });
    fixture.detectChanges();

    expect(component.isEditMode).toBe(true);
    expect(component.form.value).toEqual({
      title: 'Existing task',
      description: 'Existing description',
      status: TaskStatus.InProgress,
    });
  });

  it('does not emit save when the form is invalid', () => {
    const emitted: TaskFormValue[] = [];
    component.save.subscribe((value) => emitted.push(value));

    component.onSubmit();

    expect(emitted.length).toBe(0);
    expect(component.form.controls.title.touched).toBe(true);
  });

  it('emits save with the trimmed form value when valid', () => {
    const emitted: TaskFormValue[] = [];
    component.save.subscribe((value) => emitted.push(value));

    component.form.setValue({
      title: '  New task  ',
      description: '  Some details  ',
      status: TaskStatus.Verified,
    });

    component.onSubmit();

    expect(emitted).toEqual([
      { title: 'New task', description: 'Some details', status: TaskStatus.Verified },
    ]);
  });

  it('emits cancelForm when cancel is triggered', () => {
    let cancelled = false;
    component.cancelForm.subscribe(() => (cancelled = true));

    component.onCancel();

    expect(cancelled).toBe(true);
  });
});
