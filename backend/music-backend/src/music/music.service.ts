import { Injectable } from '@nestjs/common';
import { ConnexionBddService } from '../connexion-bdd/connexion-bdd.service';
import { Music } from '../../generated/prisma'; 

@Injectable()
export class MusicService {
  constructor(private connexionBdd: ConnexionBddService) {}

  async findAll(): Promise<Music[]> {
    return this.connexionBdd.music.findMany();
  }
}