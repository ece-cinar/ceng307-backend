import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './users/user.entity';
import { Task } from './tasks/task.entity';
import { Category } from './categories/category.entity';
import { Tag } from './tags/tag.entity';
import { UsersModule } from './users/users.module';
import { AuthModule } from './auth/auth.module';
import { TasksModule } from './tasks/tasks.module';
import { CategoriesModule } from './categories/categories.module';
import { TagsModule } from './tags/tags.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5431,
      username: 'macbookpro',
      password: '',
      database: 'ceng307db',
      entities: [User, Task, Category, Tag],
      synchronize: true,
    }),
    UsersModule,
    AuthModule,
    TasksModule,
    CategoriesModule,
    TagsModule,
  ],
})
export class AppModule {}