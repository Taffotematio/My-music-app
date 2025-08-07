import { Injectable } from '@nestjs/common';
import { ConnexionBddService } from '../connexion-bdd/connexion-bdd.service';
import { Music } from '@prisma/client';
import { CreateMusicDto } from './dto/create-music.dto';

@Injectable()
export class MusicService {
  constructor(private connexionBdd: ConnexionBddService) {}

  async findAll(): Promise<Music[]> {
    return this.connexionBdd.music.findMany();
  }

  async create(data: CreateMusicDto): Promise<Music> {
    return this.connexionBdd.music.create({ data });
  }
}