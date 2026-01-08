import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TasksService } from './tasks.service';
import { TasksController } from './tasks.controller';
import { Task } from './task.entity';
import { Category } from '../categories/category.entity';
import { Tag } from '../tags/tag.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Task, Category, Tag])], // İlişkili tabloları unutma
  providers: [TasksService],
  controllers: [TasksController],
})
export class TasksModule {}