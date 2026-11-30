import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { Etudiant } from './entities/etudiant.entity';
import { EtudiantsController } from './etudiants.controller';
import { EtudiantsService } from './etudiants.service';
import { CoursEtudiantModule } from '../cours-etudiant/cours-etudiant.module';

@Module({
  imports: [TypeOrmModule.forFeature([Etudiant]), CoursEtudiantModule],
  controllers: [EtudiantsController],
  providers: [EtudiantsService],
  exports: [EtudiantsService],
})
export class EtudiantsModule {}
