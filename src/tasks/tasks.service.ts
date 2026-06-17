import { Injectable, NotFoundException } from '@nestjs/common';
import { Task } from './task.model'; // Importamos la interfaz que creaste

@Injectable()
export class TasksService {
  // Aquí guardaremos las tareas temporalmente
  private tasks: Task[] = [];

  // Función para obtener todas las tareas
  getAllTasks(): Task[] {
    return this.tasks;
  }

  completeTask(id: number): Task {
    const task = this.tasks.find((t) => t.id === id);
    if (!task) {
      throw new NotFoundException(`Tarea con id ${id} no encontrada`);
    }
    task.completed = true;
    return task;
  }

  // Función para crear una tarea nueva
  createTask(title: string, description: string): Task {
    const newTask: Task = {
      id: Date.now(), // Generamos un ID rápido
      title: title,
      description: description,
      completed: false, // Por defecto no está completada
    };
    this.tasks.push(newTask);
    return newTask;
  }
}
