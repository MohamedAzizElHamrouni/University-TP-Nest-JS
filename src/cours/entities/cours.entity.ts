import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';

import { CoursEtudiant } from '../../cours-etudiant/entities/cours-etudiant.entity';

@Entity('cours')
export class Cours {
  @ApiProperty({ example: 1 })
  @PrimaryGeneratedColumn()
  id: number;

  @ApiProperty({ example: 'NestJS' })
  @Column()
  titre: string;

  @ApiProperty({ example: 30, description: 'Duration in hours' })
  @Column()
  duree: number;

  @OneToMany(() => CoursEtudiant, (coursEtudiant) => coursEtudiant.cours)
  coursEtudiants: CoursEtudiant[];
}
