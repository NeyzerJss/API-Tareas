import { Injectable, NotFoundException } from '@nestjs/common';
import { Task } from './task.model';
import { CreateTaskDto } from './dto/create-task.dto';

@Injectable()
export class TasksService {
  private tasks: Task[] = [];
  private nextId = 1;

  getAllTasks(completed?: boolean): Task[] {
    if (completed === undefined) {
      return this.tasks;
    }
    return this.tasks.filter((t) => t.completed === completed);
  }

  getTaskById(id: number): Task {
    const task = this.tasks.find((t) => t.id === id);
    if (!task) {
      throw new NotFoundException(`Tarea con id ${id} no encontrada`);
    }
    return task;
  }

  createTask(createTaskDto: CreateTaskDto): Task {
    const newTask: Task = {
      id: this.nextId++,
      title: createTaskDto.title,
      description: createTaskDto.description ?? '',
      completed: false,
    };
    this.tasks.push(newTask);
    return newTask;
  }

  completeTask(id: number): Task {
    const task = this.tasks.find((t) => t.id === id);
    if (!task) {
      throw new NotFoundException(`Tarea con id ${id} no encontrada`);
    }
    task.completed = true;
    return task;
  }

  uncompleteTask(id: number): Task {
    const task = this.tasks.find((t) => t.id === id);
    if (!task) {
      throw new NotFoundException(`Tarea con id ${id} no encontrada`);
    }
    task.completed = false;
    return task;
  }

  deleteTask(id: number): { message: string } {
    const index = this.tasks.findIndex((t) => t.id === id);
    if (index === -1) {
      throw new NotFoundException(`Tarea con id ${id} no encontrada`);
    }
    this.tasks.splice(index, 1);
    return { message: `Tarea ${id} eliminada correctamente` };
  }
}
