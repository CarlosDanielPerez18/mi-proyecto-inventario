import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
  ParseIntPipe,
} from '@nestjs/common';
import { EquiposService } from './equipos.service';
import { CreateEquipoDto } from './dto/create-equipo.dto';
import { UpdateEquipoDto } from './dto/update-equipo.dto';
import { FilterEquipoDto } from './dto/filter-equipo.dto';

@Controller('equipos')
export class EquiposController {
  constructor(private readonly equiposService: EquiposService) {}

  @Get()
  findAll(@Query() query: FilterEquipoDto) {
    if (Object.keys(query).length > 0) {
      return this.equiposService.filter({
        tipoEquipoId: query.tipoEquipoId
          ? parseInt(query.tipoEquipoId)
          : undefined,
        sucursalId: query.sucursalId ? parseInt(query.sucursalId) : undefined,
        asignado:
          query.asignado === 'true'
            ? true
            : query.asignado === 'false'
              ? false
              : undefined,
        numeroSerie: query.numeroSerie,
      });
    }
    return this.equiposService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.equiposService.findOne(id);
  }

  @Get('serie/:numeroSerie')
  findByNumeroSerie(@Param('numeroSerie') numeroSerie: string) {
    return this.equiposService.findByNumeroSerie(numeroSerie);
  }

  @Post()
  create(@Body() createEquipoDto: CreateEquipoDto) {
    return this.equiposService.create(createEquipoDto);
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateEquipoDto: UpdateEquipoDto,
  ) {
    return this.equiposService.update(id, updateEquipoDto);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.equiposService.remove(id);
  }

  @Patch(':id/responsiva')
  updateResponsiva(
    @Param('id', ParseIntPipe) id: number,
    @Body('pdfUrl') pdfUrl: string,
  ) {
    return this.equiposService.updateResponsivaPdf(id, pdfUrl);
  }
}
