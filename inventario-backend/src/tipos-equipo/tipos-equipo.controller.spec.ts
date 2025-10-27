import { Test, TestingModule } from '@nestjs/testing';
import { TiposEquipoController } from './tipos-equipo.controller';

describe('TiposEquipoController', () => {
  let controller: TiposEquipoController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [TiposEquipoController],
    }).compile();

    controller = module.get<TiposEquipoController>(TiposEquipoController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
