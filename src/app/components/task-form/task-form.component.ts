import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { TaskService } from '../../services/task.service';
import { Task } from '../../services/task';

@Component({
  selector: 'app-task-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './task-form.component.html'
})
export class TaskFormComponent {

  task: Task = {
    title: '',
    description: '',
    status: 'TO_DO'
  };

  constructor(
    private taskService: TaskService,
    private router: Router
  ) {}

  saveTask() {
    if (!this.task.title) {
      alert('Title is required!');
      return;
    }

    this.taskService.createTask(this.task).subscribe({
      next: () => {
        alert('Task created successfully!');
        this.router.navigate(['/']); // go back to list
      },
      error: (err) => {
        console.error(err);
        alert('Error creating task');
      }
    });
  }
}