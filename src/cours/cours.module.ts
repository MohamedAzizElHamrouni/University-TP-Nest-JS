import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { Cours } from './entities/cours.entity';
import { CoursController } from './cours.controller';
import { CoursService } from './cours.service';
import { CoursEtudiantModule } from '../cours-etudiant/cours-etudiant.module';

@Module({
  imports: [TypeOrmModule.forFeature([Cours]), CoursEtudiantModule],
  controllers: [CoursController],
  providers: [CoursService],
  exports: [CoursService],
})
export class CoursModule {}
