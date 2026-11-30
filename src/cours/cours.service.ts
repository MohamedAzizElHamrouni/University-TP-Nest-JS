import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Cours } from './entities/cours.entity';
import { CreateCoursDto } from './dto/create-cours.dto';
import { UpdateCoursDto } from './dto/update-cours.dto';

@Injectable()
export class CoursService {
  constructor(
    @InjectRepository(Cours)
    private readonly repo: Repository<Cours>,
  ) {}

  create(dto: CreateCoursDto): Promise<Cours> {
    return this.repo.save(this.repo.create(dto));
  }

  findAll(): Promise<Cours[]> {
    return this.repo.find({ order: { id: 'ASC' } });
  }

  async findOne(id: number): Promise<Cours> {
    const cours = await this.repo.findOne({ where: { id } });
    if (!cours) throw new NotFoundException(`Cours #${id} not found`);
    return cours;
  }

  async update(id: number, dto: UpdateCoursDto): Promise<Cours> {
    const cours = await this.findOne(id);
    return this.repo.save(Object.assign(cours, dto));
  }

  async remove(id: number): Promise<void> {
    const cours = await this.findOne(id);
    await this.repo.remove(cours);
  }
}
