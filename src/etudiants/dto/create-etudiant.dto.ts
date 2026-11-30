import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsNotEmpty, IsString } from 'class-validator';

export class CreateEtudiantDto {
  @ApiProperty({ example: 'Ahmed' })
  @IsString()
  @IsNotEmpty()
  nom: string;

  @ApiProperty({ example: 'ahmed@gmail.com' })
  @IsEmail()
  email: string;
}
