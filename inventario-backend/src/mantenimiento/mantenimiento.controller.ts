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
  UseInterceptors,
  UploadedFile,
  BadRequestException,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { MantenimientoService } from './mantenimiento.service';
import { UploadService } from '../upload/upload.service';
import { CreateMantenimientoDto } from './dto/create-mantenimiento.dto';
import { UpdateMantenimientoDto } from './dto/update-mantenimiento.dto';
import { FilterMantenimientoDto } from './dto/filter-mantenimiento.dto';

@Controller('mantenimiento')
export class MantenimientoController {
  constructor(
    private readonly mantenimientoService: MantenimientoService,
    private readonly uploadService: UploadService,
  ) {}

  @Get()
  findAll(@Query() filterDto: FilterMantenimientoDto) {
    if (Object.keys(filterDto).length > 0) {
      return this.mantenimientoService.filter(filterDto);
    }
    return this.mantenimientoService.findAll();
  }

  @Get('equipo/:equipoId')
  findByEquipo(@Param('equipoId', ParseIntPipe) equipoId: number) {
    return this.mantenimientoService.findByEquipo(equipoId);
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.mantenimientoService.findOne(id);
  }

  @Post()
  create(@Body() createMantenimientoDto: CreateMantenimientoDto) {
    return this.mantenimientoService.create(createMantenimientoDto);
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateMantenimientoDto: UpdateMantenimientoDto,
  ) {
    return this.mantenimientoService.update(id, updateMantenimientoDto);
  }

  @Patch(':id/pdf')
  updatePdf(
    @Param('id', ParseIntPipe) id: number,
    @Body('pdfUrl') pdfUrl: string,
  ) {
    return this.mantenimientoService.updatePdf(id, pdfUrl);
  }

  @Patch(':id/motivo')
  updateMotivo(
    @Param('id', ParseIntPipe) id: number,
    @Body('motivo') motivo: string,
  ) {
    return this.mantenimientoService.updateMotivo(id, motivo);
  }

  @Post(':id/upload-pdf')
  @UseInterceptors(FileInterceptor('file'))
  async uploadPdf(
    @Param('id', ParseIntPipe) id: number,
    @UploadedFile() file: Express.Multer.File,
  ) {
    if (!file) {
      throw new BadRequestException('No se ha proporcionado ningún archivo');
    }

    if (file.mimetype !== 'application/pdf') {
      throw new BadRequestException('El archivo debe ser un PDF');
    }

    if (file.size > 5 * 1024 * 1024) {
      throw new BadRequestException('El archivo no debe superar los 5MB');
    }

    const mantenimiento = await this.mantenimientoService.findOne(id);
    const pdfUrl = await this.uploadService.uploadMantenimientoPdf(
      file,
      mantenimiento.equipo.numeroSerie,
      mantenimiento.semestre,
    );
    return this.mantenimientoService.updatePdf(id, pdfUrl);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.mantenimientoService.remove(id);
  }
}
