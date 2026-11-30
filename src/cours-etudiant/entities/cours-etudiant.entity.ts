import {
  Entity,
  PrimaryGeneratedColumn,
  ManyToOne,
  JoinColumn,
  Column,
  Unique,
} from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';

import { Etudiant } from '../../etudiants/entities/etudiant.entity';
import { Cours } from '../../cours/entities/cours.entity';

@Entity('cours_etudiant')
@Unique(['etudiant', 'cours'])
export class CoursEtudiant {
  @ApiProperty({ example: 1 })
  @PrimaryGeneratedColumn()
  id: number;

  @ApiProperty({ type: () => Etudiant })
  @ManyToOne(() => Etudiant, (etudiant) => etudiant.coursEtudiants, {
    nullable: false,
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'etudiantId' })
  etudiant: Etudiant;

  @ApiProperty({ type: () => Cours })
  @ManyToOne(() => Cours, (cours) => cours.coursEtudiants, {
    nullable: false,
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'coursId' })
  cours: Cours;

  // Postgres "date" columns are returned as 'YYYY-MM-DD' strings by the pg driver.
  @ApiProperty({ example: '2026-11-30' })
  @Column({ type: 'date' })
  dateInscription: string;
}
