import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';

import { Etudiant } from './etudiants/entities/etudiant.entity';
import { Cours } from './cours/entities/cours.entity';
import { CoursEtudiant } from './cours-etudiant/entities/cours-etudiant.entity';
import { EtudiantsModule } from './etudiants/etudiants.module';
import { CoursModule } from './cours/cours.module';
import { CoursEtudiantModule } from './cours-etudiant/cours-etudiant.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        type: 'postgres',
        host: config.get<string>('DB_HOST', 'localhost'),
        port: parseInt(config.get<string>('DB_PORT', '5432'), 10),
        username: config.get<string>('DB_USERNAME', 'postgres'),
        password: config.get<string>('DB_PASSWORD', 'postgres'),
        database: config.get<string>('DB_NAME', 'universite'),
        entities: [Etudiant, Cours, CoursEtudiant],
        // Development only: auto-creates/updates tables. Do not use in production.
        synchronize: config.get<string>('DB_SYNCHRONIZE', 'true') === 'true',
        retryAttempts: 10,
        retryDelay: 3000,
      }),
    }),
    EtudiantsModule,
    CoursModule,
    CoursEtudiantModule,
  ],
})
export class AppModule {}
