import { ApiProperty } from '@nestjs/swagger';
import { IsDateString } from 'class-validator';

export class UpdateCoursEtudiantDto {
  @ApiProperty({ example: '2026-12-01', description: 'New enrollment date (YYYY-MM-DD)' })
  @IsDateString()
  dateInscription: string;
}
