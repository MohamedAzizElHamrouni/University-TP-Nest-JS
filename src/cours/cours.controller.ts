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

import { CoursService } from './cours.service';
import { CreateCoursDto } from './dto/create-cours.dto';
import { UpdateCoursDto } from './dto/update-cours.dto';
import { CoursEtudiantService } from '../cours-etudiant/cours-etudiant.service';

@ApiTags('cours')
@Controller('cours')
export class CoursController {
  constructor(
    private readonly coursService: CoursService,
    private readonly coursEtudiantService: CoursEtudiantService,
  ) {}

  @Post()
  @ApiOperation({ summary: 'Create a course' })
  create(@Body() dto: CreateCoursDto) {
    return this.coursService.create(dto);
  }

  @Get()
  @ApiOperation({ summary: 'List all courses' })
  findAll() {
    return this.coursService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a course by id' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.coursService.findOne(id);
  }

  @Get(':id/etudiants')
  @ApiOperation({ summary: 'List all students enrolled in a course' })
  findEtudiants(@Param('id', ParseIntPipe) id: number) {
    return this.coursEtudiantService.findEtudiantsByCours(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a course' })
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateCoursDto) {
    return this.coursService.update(id, dto);
  }

  @Delete(':id')
  @HttpCode(204)
  @ApiOperation({ summary: 'Delete a course (and its enrollments)' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.coursService.remove(id);
  }
}
