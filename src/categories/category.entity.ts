import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { Task } from '../tasks/task.entity';

@Entity()
export class Category {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  // DÜZELTİLDİ: task.category (tekil)
  @OneToMany(() => Task, (task) => task.category)
  tasks: Task[];
}