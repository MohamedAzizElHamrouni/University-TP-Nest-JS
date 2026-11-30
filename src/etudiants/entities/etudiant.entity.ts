import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';

import { CoursEtudiant } from '../../cours-etudiant/entities/cours-etudiant.entity';

@Entity('etudiant')
export class Etudiant {
  @ApiProperty({ example: 1 })
  @PrimaryGeneratedColumn()
  id: number;

  @ApiProperty({ example: 'Ahmed' })
  @Column()
  nom: string;

  @ApiProperty({ example: 'ahmed@gmail.com' })
  @Column({ unique: true })
  email: string;

  @OneToMany(() => CoursEtudiant, (coursEtudiant) => coursEtudiant.etudiant)
  coursEtudiants: CoursEtudiant[];
}
