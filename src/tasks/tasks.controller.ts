import { Controller, Get, Post, Body, Delete, Param, UseGuards, Request } from '@nestjs/common';
import { TasksService } from './tasks.service';
import { AuthGuard } from '@nestjs/passport';

@Controller('tasks')
@UseGuards(AuthGuard('jwt')) // Bu controller'a sadece giriş yapanlar erişebilir
export class TasksController {
  constructor(private readonly tasksService: TasksService) {}

  @Get()
  findAll(@Request() req) {
    // İstek atan kullanıcının ID'sini alıyoruz
    return this.tasksService.findAll(req.user.userId);
  }

  @Post()
  create(@Body() body, @Request() req) {
    return this.tasksService.create(body, req.user.userId);
  }

  @Delete(':id')
  delete(@Param('id') id: string) {
    return this.tasksService.delete(+id);
  }
}