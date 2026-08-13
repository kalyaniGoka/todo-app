import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Task, TaskStatus } from '../models/task.model';
import { TaskItem } from '../task-item/task-item';

/**
 * Renders a collection of tasks using the reusable TaskItem component and
 * forwards its output events up to the parent, which owns the actual data.
 */
@Component({
  selector: 'app-task-list',
  imports: [TaskItem],
  templateUrl: './task-list.html',
  styleUrl: './task-list.scss',
})
export class TaskList {
  @Input() tasks: Task[] = [];
  @Input() emptyMessage = 'No tasks yet. Add one to get started!';

  @Output() edit = new EventEmitter<Task>();
  @Output() delete = new EventEmitter<Task>();
  @Output() statusChange = new EventEmitter<{ task: Task; status: TaskStatus }>();

  trackById(_index: number, task: Task): string {
    return task.id;
  }
}
