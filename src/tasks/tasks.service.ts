import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Task } from './task.entity';
import { Category } from '../categories/category.entity';
import { Tag } from '../tags/tag.entity';

@Injectable()
export class TasksService {
  constructor(
    @InjectRepository(Task) private tasksRepo: Repository<Task>,
    @InjectRepository(Category) private categoryRepo: Repository<Category>, // Kategori kontrolü için
    @InjectRepository(Tag) private tagRepo: Repository<Tag>, // Tag kontrolü için
  ) {}

  // Sadece giriş yapan kullanıcının görevlerini getirir
  async findAll(userId: number): Promise<Task[]> {
    return this.tasksRepo.find({
      where: { user: { id: userId } },
      relations: ['category', 'tags'], // İlişkili verileri de getir
    });
  }

  async create(createTaskDto: any, userId: number): Promise<Task> {
    const { title, description, categoryId, tagIds } = createTaskDto;

    // Kategori ve Tagleri bul
    const category = await this.categoryRepo.findOne({ where: { id: categoryId } });
    
    // Tag ID listesinden (Array) tag objelerini bul (Many-to-Many için)
    // Eğer tagIds boş gelirse hata vermemesi için kontrol ekle
    let tags = [];
    if (tagIds && tagIds.length > 0) {
        // ID listesi ile tagleri bulma yöntemi (TypeORM sürümüne göre değişebilir, basit hali:)
        tags = await this.tagRepo.findByIds(tagIds); 
    }

    const newTask = this.tasksRepo.create({
      title,
      description,
      user: { id: userId }, // Kullanıcıyı ilişkilendir
      category,             // 1:N İlişkiyi kur
      tags,                 // M:N İlişkiyi kur
    });

    return this.tasksRepo.save(newTask);
  }

  async delete(id: number): Promise<void> {
    await this.tasksRepo.delete(id);
  }
}