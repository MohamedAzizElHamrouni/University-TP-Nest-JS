import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { CoursEtudiant } from './entities/cours-etudiant.entity';
import { Etudiant } from '../etudiants/entities/etudiant.entity';
import { Cours } from '../cours/entities/cours.entity';
import { CreateCoursEtudiantDto } from './dto/create-cours-etudiant.dto';
import { UpdateCoursEtudiantDto } from './dto/update-cours-etudiant.dto';

@Injectable()
export class CoursEtudiantService {
  constructor(
    @InjectRepository(CoursEtudiant)
    private readonly repo: Repository<CoursEtudiant>,
    @InjectRepository(Etudiant)
    private readonly etudiantRepo: Repository<Etudiant>,
    @InjectRepository(Cours)
    private readonly coursRepo: Repository<Cours>,
  ) {}

  /** Enroll a student in a course. */
  async create(dto: CreateCoursEtudiantDto): Promise<CoursEtudiant> {
    const etudiant = await this.etudiantRepo.findOne({ where: { id: dto.etudiantId } });
    if (!etudiant) throw new NotFoundException(`Etudiant #${dto.etudiantId} not found`);

    const cours = await this.coursRepo.findOne({ where: { id: dto.coursId } });
    if (!cours) throw new NotFoundException(`Cours #${dto.coursId} not found`);

    const already = await this.repo.exists({
      where: { etudiant: { id: etudiant.id }, cours: { id: cours.id } },
    });
    if (already) {
      throw new ConflictException(
        `Etudiant #${etudiant.id} is already enrolled in cours #${cours.id}`,
      );
    }

    const inscription = this.repo.create({
      etudiant,
      cours,
      dateInscription: dto.dateInscription ?? new Date().toISOString().slice(0, 10),
    });
    return this.repo.save(inscription);
  }

  findAll(): Promise<CoursEtudiant[]> {
    return this.repo.find({
      relations: { etudiant: true, cours: true },
      order: { id: 'ASC' },
    });
  }

  async findOne(id: number): Promise<CoursEtudiant> {
    const inscription = await this.repo.findOne({
      where: { id },
      relations: { etudiant: true, cours: true },
    });
    if (!inscription) throw new NotFoundException(`Inscription #${id} not found`);
    return inscription;
  }

  async update(id: number, dto: UpdateCoursEtudiantDto): Promise<CoursEtudiant> {
    const inscription = await this.findOne(id);
    inscription.dateInscription = dto.dateInscription;
    return this.repo.save(inscription);
  }

  async remove(id: number): Promise<void> {
    const inscription = await this.findOne(id);
    await this.repo.remove(inscription);
  }

  /** All courses of a student, with the enrollment date. */
  async findCoursByEtudiant(etudiantId: number) {
    const etudiant = await this.etudiantRepo.findOne({ where: { id: etudiantId } });
    if (!etudiant) throw new NotFoundException(`Etudiant #${etudiantId} not found`);

    const inscriptions = await this.repo.find({
      where: { etudiant: { id: etudiantId } },
      relations: { cours: true },
      order: { id: 'ASC' },
    });
    return {
      etudiant: { id: etudiant.id, nom: etudiant.nom, email: etudiant.email },
      cours: inscriptions.map((i) => ({
        ...i.cours,
        inscriptionId: i.id,
        dateInscription: i.dateInscription,
      })),
    };
  }

  /** All students of a course, with the enrollment date. */
  async findEtudiantsByCours(coursId: number) {
    const cours = await this.coursRepo.findOne({ where: { id: coursId } });
    if (!cours) throw new NotFoundException(`Cours #${coursId} not found`);

    const inscriptions = await this.repo.find({
      where: { cours: { id: coursId } },
      relations: { etudiant: true },
      order: { id: 'ASC' },
    });
    return {
      cours: { id: cours.id, titre: cours.titre, duree: cours.duree },
      etudiants: inscriptions.map((i) => ({
        ...i.etudiant,
        inscriptionId: i.id,
        dateInscription: i.dateInscription,
      })),
    };
  }
}
