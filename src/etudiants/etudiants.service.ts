import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Etudiant } from './entities/etudiant.entity';
import { CreateEtudiantDto } from './dto/create-etudiant.dto';
import { UpdateEtudiantDto } from './dto/update-etudiant.dto';

@Injectable()
export class EtudiantsService {
  constructor(
    @InjectRepository(Etudiant)
    private readonly repo: Repository<Etudiant>,
  ) {}

  async create(dto: CreateEtudiantDto): Promise<Etudiant> {
    await this.assertEmailFree(dto.email);
    return this.repo.save(this.repo.create(dto));
  }

  findAll(): Promise<Etudiant[]> {
    return this.repo.find({ order: { id: 'ASC' } });
  }

  async findOne(id: number): Promise<Etudiant> {
    const etudiant = await this.repo.findOne({ where: { id } });
    if (!etudiant) throw new NotFoundException(`Etudiant #${id} not found`);
    return etudiant;
  }

  async update(id: number, dto: UpdateEtudiantDto): Promise<Etudiant> {
    const etudiant = await this.findOne(id);
    if (dto.email && dto.email !== etudiant.email) {
      await this.assertEmailFree(dto.email);
    }
    return this.repo.save(Object.assign(etudiant, dto));
  }

  async remove(id: number): Promise<void> {
    const etudiant = await this.findOne(id);
    await this.repo.remove(etudiant);
  }

  private async assertEmailFree(email: string): Promise<void> {
    if (await this.repo.exists({ where: { email } })) {
      throw new ConflictException(`Email "${email}" is already used`);
    }
  }
}
