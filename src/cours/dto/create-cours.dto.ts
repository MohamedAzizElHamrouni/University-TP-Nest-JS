import { ApiProperty } from '@nestjs/swagger';
import { IsInt, IsNotEmpty, IsPositive, IsString } from 'class-validator';

export class CreateCoursDto {
  @ApiProperty({ example: 'NestJS' })
  @IsString()
  @IsNotEmpty()
  titre: string;

  @ApiProperty({ example: 30, description: 'Duration in hours' })
  @IsInt()
  @IsPositive()
  duree: number;
}
