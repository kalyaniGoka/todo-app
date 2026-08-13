import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Task, TASK_STATUSES, TaskStatus } from '../models/task.model';

/**
 * Presentational, reusable component that renders a single to-do task.
 * All data flows in via @Input and all user actions flow out via @Output,
 * so this component has no knowledge of where tasks are stored.
 */
@Component({
  selector: 'app-task-item',
  imports: [],
  templateUrl: './task-item.html',
  styleUrl: './task-item.scss',
})
export class TaskItem {
  @Input({ required: true }) task!: Task;

  @Output() edit = new EventEmitter<Task>();
  @Output() delete = new EventEmitter<Task>();
  @Output() statusChange = new EventEmitter<{ task: Task; status: TaskStatus }>();

  readonly statuses = TASK_STATUSES;

  onEditClick(): void {
    this.edit.emit(this.task);
  }

  onDeleteClick(): void {
    this.delete.emit(this.task);
  }

  onStatusSelected(event: Event): void {
    const select = event.target as HTMLSelectElement;
    this.statusChange.emit({ task: this.task, status: select.value as TaskStatus });
  }

  /** Modifier class only (e.g. "status-completed"), used for the card's accent color. */
  statusModifierClass(status: TaskStatus): string {
    return 'status-' + status.toLowerCase().replace(/\s+/g, '-');
  }

  /** Full class list for the pill-shaped status badge. */
  statusBadgeClass(status: TaskStatus): string {
    return 'status-badge ' + this.statusModifierClass(status);
  }
}
