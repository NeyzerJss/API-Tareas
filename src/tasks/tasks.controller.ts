import { Controller, Get, Post, Body } from '@nestjs/common';
import { TasksService } from './tasks.service';

// Esto significa que la ruta base será localhost:3000/tasks
@Controller('tasks')
export class TasksController {
  // Inyección de dependencias: Le damos el servicio al controlador
  constructor(private tasksService: TasksService) {}

  // Cuando alguien entre a GET /tasks
  @Get()
  getAllTasks() {
    return this.tasksService.getAllTasks();
  }

  // Cuando alguien envíe datos a POST /tasks
  @Post()
  createTask(
    @Body('title') title: string,
    @Body('description') description: string,
  ) {
    // @Body('title') extrae solo el título de lo que envíe el usuario
    return this.tasksService.createTask(title, description);
  }
  @Post('complete')
  completeTask(@Body('id') id: number) {
    return this.tasksService.completeTask(id);
  }
}
