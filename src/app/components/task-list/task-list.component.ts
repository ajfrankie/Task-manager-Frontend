import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TaskService } from '../../services/task.service';
import { Task } from '../../services/task';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './task-list.component.html'
})
export class TaskListComponent implements OnInit {

  tasks: Task[] = [];

  constructor(private taskService: TaskService) {}

  ngOnInit(): void {
  console.log("Component loaded"); // ✅ add this
  this.loadTasks();
}

loadTasks() {
  this.taskService.getTasks().subscribe({
    next: (data) => {
      console.log("DATA:", data); // ✅ check this
      this.tasks = data;
    },
    error: (err) => {
      console.error("ERROR:", err);
    }
  });
}

  deleteTask(id: number) {
    this.taskService.deleteTask(id).subscribe(() => {
      this.loadTasks();
    });
  }
}