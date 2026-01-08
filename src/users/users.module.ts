import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsersService } from './users.service';
import { UsersController } from './users.controller';
import { User } from './user.entity';

@Module({
  imports: [TypeOrmModule.forFeature([User])], // Veritabanı tablosunu tanıttık
  providers: [UsersService],
  controllers: [UsersController],
  exports: [UsersService], // Auth modülü kullanabilsin diye dışarı açtık
})
export class UsersModule {}