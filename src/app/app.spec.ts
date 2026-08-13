import { ComponentFixture, TestBed } from '@angular/core/testing';

import { App } from './app';
import { TaskStatus } from './models/task.model';

describe('App', () => {
  let fixture: ComponentFixture<App>;
  let app: App;

  beforeEach(async () => {
    localStorage.clear();
    await TestBed.configureTestingModule({
      imports: [App],
    }).compileComponents();

    fixture = TestBed.createComponent(App);
    app = fixture.componentInstance;
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('should create the app', () => {
    expect(app).toBeTruthy();
  });

  it('renders the page title', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('To-Do Tasks');
  });

  it('opens the add-task form when "Add Task" is clicked', () => {
    expect(fixture.nativeElement.querySelector('app-task-form')).toBeNull();

    const addButton = fixture.nativeElement.querySelector('.btn--primary') as HTMLButtonElement;
    addButton.click();
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('app-task-form')).not.toBeNull();
  });

  it('adds a new task through the form and closes the form afterwards', () => {
    (app as any).openAddForm();
    fixture.detectChanges();

    const before = (app as any).totalCount();
    (app as any).onSave({
      title: 'New task from test',
      description: 'desc',
      status: TaskStatus.New,
    });
    fixture.detectChanges();

    expect((app as any).totalCount()).toBe(before + 1);
    expect((app as any).showForm()).toBe(false);
  });

  it('filters tasks by status', () => {
    (app as any).onSave({ title: 'Filter me', description: '', status: TaskStatus.Verified });
    fixture.detectChanges();

    (app as any).statusFilter.set(TaskStatus.Verified);
    fixture.detectChanges();

    const filtered = (app as any).filteredTasks();
    expect(filtered.every((task: { status: TaskStatus }) => task.status === TaskStatus.Verified)).toBe(
      true,
    );
    expect(filtered.some((task: { title: string }) => task.title === 'Filter me')).toBe(true);
  });
});
