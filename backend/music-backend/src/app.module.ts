import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { MusicModule } from './music/music.module';
import { ConnexionBddService } from './connexion-bdd/connexion-bdd.service';


@Module({
  imports: [MusicModule],
  controllers: [AppController],
  providers: [AppService, ConnexionBddService], 
})
export class AppModule {}