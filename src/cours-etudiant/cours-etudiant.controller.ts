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

import { CoursEtudiantService } from './cours-etudiant.service';
import { CreateCoursEtudiantDto } from './dto/create-cours-etudiant.dto';
import { UpdateCoursEtudiantDto } from './dto/update-cours-etudiant.dto';

@ApiTags('inscriptions (cours-etudiant)')
@Controller('inscriptions')
export class CoursEtudiantController {
  constructor(private readonly service: CoursEtudiantService) {}

  @Post()
  @ApiOperation({ summary: 'Enroll a student in a course' })
  create(@Body() dto: CreateCoursEtudiantDto) {
    return this.service.create(dto);
  }

  @Get()
  @ApiOperation({ summary: 'List all enrollments (with student and course)' })
  findAll() {
    return this.service.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get an enrollment by id' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.service.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Change the enrollment date' })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateCoursEtudiantDto,
  ) {
    return this.service.update(id, dto);
  }

  @Delete(':id')
  @HttpCode(204)
  @ApiOperation({ summary: 'Cancel an enrollment' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.service.remove(id);
  }
}
