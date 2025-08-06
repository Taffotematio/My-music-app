import { Module } from '@nestjs/common';
import { MusicController } from './music.controller';
import { MusicService } from './music.service';
import { ConnexionBddService } from '../connexion-bdd/connexion-bdd.service'; 

@Module({
  imports: [],
  controllers: [MusicController],
  providers: [MusicService, ConnexionBddService], 
})
export class MusicModule {}