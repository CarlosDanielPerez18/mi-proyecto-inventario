import { Test, TestingModule } from '@nestjs/testing';
import { TiposEquipoService } from './tipos-equipo.service';

describe('TiposEquipoService', () => {
  let service: TiposEquipoService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [TiposEquipoService],
    }).compile();

    service = module.get<TiposEquipoService>(TiposEquipoService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
