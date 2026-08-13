import { Component, computed, signal } from '@angular/core';
import { Task, TaskFormValue, TaskStatus, TASK_STATUSES } from './models/task.model';
import { TaskService } from './services/task';
import { TaskForm } from './task-form/task-form';
import { TaskList } from './task-list/task-list';

type StatusFilter = 'All' | TaskStatus;

/**
 * Main component and entry point of the application. Owns the "current
 * view" state (which filter is active, whether the form is open, which
 * task is being edited) and delegates data storage to TaskService.
 */
@Component({
  selector: 'app-root',
  imports: [TaskForm, TaskList],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly title = 'To-Do Tasks';

  protected readonly statusOptions: StatusFilter[] = ['All', ...TASK_STATUSES];
  protected readonly statusFilter = signal<StatusFilter>('All');

  protected readonly showForm = signal(false);
  protected readonly editingTask = signal<Task | null>(null);

  protected readonly filteredTasks = computed(() => {
    const filter = this.statusFilter();
    const tasks = this.taskService.tasks();
    return filter === 'All' ? tasks : tasks.filter((task) => task.status === filter);
  });

  protected readonly totalCount = computed(() => this.taskService.tasks().length);

  constructor(private readonly taskService: TaskService) {}

  protected onFilterChange(event: Event): void {
    const select = event.target as HTMLSelectElement;
    this.statusFilter.set(select.value as StatusFilter);
  }

  protected openAddForm(): void {
    this.editingTask.set(null);
    this.showForm.set(true);
  }

  protected openEditForm(task: Task): void {
    this.editingTask.set(task);
    this.showForm.set(true);
  }

  protected closeForm(): void {
    this.showForm.set(false);
    this.editingTask.set(null);
  }

  protected onSave(value: TaskFormValue): void {
    const editing = this.editingTask();
    if (editing) {
      this.taskService.updateTask(editing.id, value);
    } else {
      this.taskService.addTask(value);
    }
    this.closeForm();
  }

  protected onDelete(task: Task): void {
    this.taskService.deleteTask(task.id);
  }

  protected onStatusChange(change: { task: Task; status: TaskStatus }): void {
    this.taskService.updateStatus(change.task.id, change.status);
  }
}
