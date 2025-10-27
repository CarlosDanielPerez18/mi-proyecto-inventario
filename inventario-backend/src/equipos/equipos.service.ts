import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateEquipoDto } from './dto/create-equipo.dto';
import { UpdateEquipoDto } from './dto/update-equipo.dto';

@Injectable()
export class EquiposService {
  constructor(private prisma: PrismaService) {}

  async findAll() {
    return this.prisma.equipo.findMany({
      include: {
        tipoEquipo: true,
        sucursal: true,
        especificaciones: true,
        historial: {
          orderBy: { fechaAsignacion: 'desc' },
        },
        modificaciones: {
          orderBy: { fechaCambio: 'desc' },
        },
        cargador: true,
        mantenimientos: {
          orderBy: { semestre: 'desc' },
        },
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOne(id: number) {
    const equipo = await this.prisma.equipo.findUnique({
      where: { id },
      include: {
        tipoEquipo: true,
        sucursal: true,
        especificaciones: true,
        historial: {
          orderBy: { fechaAsignacion: 'desc' },
        },
        modificaciones: {
          orderBy: { fechaCambio: 'desc' },
        },
        cargador: true,
        mantenimientos: {
          orderBy: { semestre: 'desc' },
        },
      },
    });

    if (!equipo) {
      throw new NotFoundException(`Equipo con ID ${id} no encontrado`);
    }

    return equipo;
  }

  async findByNumeroSerie(numeroSerie: string) {
    const equipo = await this.prisma.equipo.findUnique({
      where: { numeroSerie },
      include: {
        tipoEquipo: true,
        sucursal: true,
        especificaciones: true,
        historial: {
          orderBy: { fechaAsignacion: 'desc' },
        },
        modificaciones: {
          orderBy: { fechaCambio: 'desc' },
        },
        cargador: true,
        mantenimientos: {
          orderBy: { semestre: 'desc' },
        },
      },
    });

    if (!equipo) {
      throw new NotFoundException(
        `Equipo con número de serie ${numeroSerie} no encontrado`,
      );
    }

    return equipo;
  }

  async create(createEquipoDto: CreateEquipoDto) {
    return this.prisma.equipo.create({
      data: {
        numeroSerie: createEquipoDto.numeroSerie,
        marca: createEquipoDto.marca,
        modelo: createEquipoDto.modelo,
        tipoEquipoId: createEquipoDto.tipoEquipoId,
        sucursalId: createEquipoDto.sucursalId,
        personaAsignada: createEquipoDto.personaAsignada,
        fechaAsignacion: createEquipoDto.fechaAsignacion
          ? new Date(createEquipoDto.fechaAsignacion)
          : null,
        asignado: createEquipoDto.asignado || false,
        responsivaPdfUrl: createEquipoDto.responsivaPdfUrl,
      },
      include: {
        tipoEquipo: true,
        sucursal: true,
      },
    });
  }

  async update(id: number, updateEquipoDto: UpdateEquipoDto) {
    await this.findOne(id);

    return this.prisma.equipo.update({
      where: { id },
      data: {
        ...updateEquipoDto,
        fechaAsignacion: updateEquipoDto.fechaAsignacion
          ? new Date(updateEquipoDto.fechaAsignacion as string | number | Date)
          : undefined,
      },
      include: {
        tipoEquipo: true,
        sucursal: true,
        especificaciones: true,
        historial: true,
        modificaciones: true,
        cargador: true,
        mantenimientos: true,
      },
    });
  }

  async remove(id: number) {
    await this.findOne(id);

    return this.prisma.equipo.delete({
      where: { id },
    });
  }

  async filter(params: {
    tipoEquipoId?: number;
    sucursalId?: number;
    asignado?: boolean;
    numeroSerie?: string;
  }) {
    return this.prisma.equipo.findMany({
      where: {
        tipoEquipoId: params.tipoEquipoId,
        sucursalId: params.sucursalId,
        asignado: params.asignado,
        numeroSerie: params.numeroSerie
          ? {
              contains: params.numeroSerie,
              mode: 'insensitive',
            }
          : undefined,
      },
      include: {
        tipoEquipo: true,
        sucursal: true,
        especificaciones: true,
        historial: true,
        modificaciones: true,
        cargador: true,
        mantenimientos: true,
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async updateResponsivaPdf(id: number, pdfUrl: string) {
    await this.findOne(id);

    return this.prisma.equipo.update({
      where: { id },
      data: { responsivaPdfUrl: pdfUrl },
    });
  }
}
