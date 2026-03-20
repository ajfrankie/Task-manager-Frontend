import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Task {}

export interface Task {
  id?: number;
  title: string;
  description: string;
  status: string;
  createdAt?: string;
}