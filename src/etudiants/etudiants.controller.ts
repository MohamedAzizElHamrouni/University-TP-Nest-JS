import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  Param,
  ParseIntPipe,
  Patch,
  Post,
} from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';

import { EtudiantsService } from './etudiants.service';
import { CreateEtudiantDto } from './dto/create-etudiant.dto';
import { UpdateEtudiantDto } from './dto/update-etudiant.dto';
import { CoursEtudiantService } from '../cours-etudiant/cours-etudiant.service';

@ApiTags('etudiants')
@Controller('etudiants')
export class EtudiantsController {
  constructor(
    private readonly etudiantsService: EtudiantsService,
    private readonly coursEtudiantService: CoursEtudiantService,
  ) {}

  @Post()
  @ApiOperation({ summary: 'Create a student' })
  create(@Body() dto: CreateEtudiantDto) {
    return this.etudiantsService.create(dto);
  }

  @Get()
  @ApiOperation({ summary: 'List all students' })
  findAll() {
    return this.etudiantsService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a student by id' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.etudiantsService.findOne(id);
  }

  @Get(':id/cours')
  @ApiOperation({ summary: 'List all courses a student is enrolled in' })
  findCours(@Param('id', ParseIntPipe) id: number) {
    return this.coursEtudiantService.findCoursByEtudiant(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a student' })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateEtudiantDto,
  ) {
    return this.etudiantsService.update(id, dto);
  }

  @Delete(':id')
  @HttpCode(204)
  @ApiOperation({ summary: 'Delete a student (and their enrollments)' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.etudiantsService.remove(id);
  }
}
