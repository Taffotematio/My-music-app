import { Test, TestingModule } from '@nestjs/testing';
import { ConnexionBddService } from './connexion-bdd.service';

describe('ConnexionBddService', () => {
  let service: ConnexionBddService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [ConnexionBddService],
    }).compile();

    service = module.get<ConnexionBddService>(ConnexionBddService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
