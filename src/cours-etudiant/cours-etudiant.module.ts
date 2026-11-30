import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { CoursEtudiant } from './entities/cours-etudiant.entity';
import { Etudiant } from '../etudiants/entities/etudiant.entity';
import { Cours } from '../cours/entities/cours.entity';
import { CoursEtudiantController } from './cours-etudiant.controller';
import { CoursEtudiantService } from './cours-etudiant.service';

@Module({
  imports: [TypeOrmModule.forFeature([CoursEtudiant, Etudiant, Cours])],
  controllers: [CoursEtudiantController],
  providers: [CoursEtudiantService],
  exports: [CoursEtudiantService],
})
export class CoursEtudiantModule {}
