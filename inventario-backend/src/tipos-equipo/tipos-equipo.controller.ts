import { Controller, Get, Param, ParseIntPipe } from '@nestjs/common';
import { TiposEquipoService } from './tipos-equipo.service';

@Controller('tipos-equipo')
export class TiposEquipoController {
  constructor(private readonly tiposEquipoService: TiposEquipoService) {}

  @Get()
  findAll() {
    return this.tiposEquipoService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.tiposEquipoService.findOne(id);
  }
}
