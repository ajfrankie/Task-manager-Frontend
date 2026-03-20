import { Routes } from '@angular/router';
import { TaskListComponent } from './components/task-list/task-list.component';
import { TaskFormComponent } from './components/task-form/task-form.component';

export const routes: Routes = [
  { path: '', component: TaskListComponent },       // Home (list)
  { path: 'add', component: TaskFormComponent },    // Add task
  { path: 'edit/:id', component: TaskFormComponent } // Edit task
];