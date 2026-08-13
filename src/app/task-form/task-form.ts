import {
  Component,
  EventEmitter,
  inject,
  Input,
  OnChanges,
  Output,
  SimpleChanges,
} from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Task, TASK_STATUSES, TaskFormValue, TaskStatus } from '../models/task.model';

/**
 * Add/edit form for a task. When `task` is supplied the form is pre-filled
 * and acts as an editor; otherwise it behaves as a "new task" form.
 * Emits the collected form value via @Output rather than mutating state
 * itself, keeping persistence concerns in the parent/service.
 */
@Component({
  selector: 'app-task-form',
  imports: [ReactiveFormsModule],
  templateUrl: './task-form.html',
  styleUrl: './task-form.scss',
})
export class TaskForm implements OnChanges {
  @Input() task: Task | null = null;

  @Output() save = new EventEmitter<TaskFormValue>();
  @Output() cancelForm = new EventEmitter<void>();

  readonly statuses = TASK_STATUSES;

  private readonly fb = inject(FormBuilder);

  readonly form = this.fb.group({
    title: this.fb.control('', [Validators.required, Validators.maxLength(80)]),
    description: this.fb.control('', [Validators.maxLength(500)]),
    status: this.fb.control<TaskStatus>(TaskStatus.New, [Validators.required]),
  });

  get isEditMode(): boolean {
    return this.task !== null;
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['task']) {
      this.form.reset({
        title: this.task?.title ?? '',
        description: this.task?.description ?? '',
        status: this.task?.status ?? TaskStatus.New,
      });
    }
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const value = this.form.getRawValue();
    this.save.emit({
      title: value.title!.trim(),
      description: (value.description ?? '').trim(),
      status: value.status!,
    });
  }

  onCancel(): void {
    this.cancelForm.emit();
  }
}
