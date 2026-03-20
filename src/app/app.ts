import { Component } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink],
  template: `
    <h1>Task Manager</h1>

    <a routerLink="/">Home</a> |
    <a routerLink="/add">Add Task</a>

    <hr>

    <router-outlet></router-outlet>
  `
})
export class AppComponent {}