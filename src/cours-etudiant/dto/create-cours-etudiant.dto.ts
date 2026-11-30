import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsDateString, IsInt, IsOptional, IsPositive } from 'class-validator';

export class CreateCoursEtudiantDto {
  @ApiProperty({ example: 1, description: 'Id of the student' })
  @IsInt()
  @IsPositive()
  etudiantId: number;

  @ApiProperty({ example: 1, description: 'Id of the course' })
  @IsInt()
  @IsPositive()
  coursId: number;

  @ApiPropertyOptional({
    example: '2026-11-30',
    description: 'Enrollment date (YYYY-MM-DD). Defaults to today.',
  })
  @IsOptional()
  @IsDateString()
  dateInscription?: string;
}
