import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateMantenimientoDto } from './dto/create-mantenimiento.dto';
import { UpdateMantenimientoDto } from './dto/update-mantenimiento.dto';

@Injectable()
export class MantenimientoService {
  constructor(private prisma: PrismaService) {}

  async findAll() {
    return this.prisma.mantenimiento.findMany({
      include: {
        equipo: {
          include: {
            tipoEquipo: true,
            sucursal: true,
          },
        },
      },
      orderBy: [{ semestre: 'desc' }, { createdAt: 'desc' }],
    });
  }

  async findOne(id: number) {
    const mantenimiento = await this.prisma.mantenimiento.findUnique({
      where: { id },
      include: {
        equipo: {
          include: {
            tipoEquipo: true,
            sucursal: true,
          },
        },
      },
    });

    if (!mantenimiento) {
      throw new NotFoundException(`Mantenimiento con ID ${id} no encontrado`);
    }

    return mantenimiento;
  }

  async findByEquipo(equipoId: number) {
    return this.prisma.mantenimiento.findMany({
      where: { equipoId },
      orderBy: { semestre: 'desc' },
    });
  }

  async filter(params: {
    equipoId?: number;
    semestre?: string;
    realizado?: boolean;
    sucursalId?: number;
  }) {
    return this.prisma.mantenimiento.findMany({
      where: {
        equipoId: params.equipoId,
        semestre: params.semestre,
        realizado: params.realizado,
        equipo: params.sucursalId
          ? {
              sucursalId: params.sucursalId,
            }
          : undefined,
      },
      include: {
        equipo: {
          include: {
            tipoEquipo: true,
            sucursal: true,
          },
        },
      },
      orderBy: [{ semestre: 'desc' }, { createdAt: 'desc' }],
    });
  }

  async create(createMantenimientoDto: CreateMantenimientoDto) {
    return this.prisma.mantenimiento.create({
      data: {
        equipoId: createMantenimientoDto.equipoId,
        semestre: createMantenimientoDto.semestre,
        realizado: createMantenimientoDto.realizado,
        motivo: createMantenimientoDto.motivo,
        pdfUrl: createMantenimientoDto.pdfUrl,
        fechaRealizado: createMantenimientoDto.fechaRealizado
          ? new Date(createMantenimientoDto.fechaRealizado)
          : null,
      },
      include: {
        equipo: {
          include: {
            tipoEquipo: true,
            sucursal: true,
          },
        },
      },
    });
  }

  async update(id: number, updateMantenimientoDto: UpdateMantenimientoDto) {
    await this.findOne(id);

    return this.prisma.mantenimiento.update({
      where: { id },
      data: {
        ...updateMantenimientoDto,
        fechaRealizado: updateMantenimientoDto.fechaRealizado
          ? new Date(updateMantenimientoDto.fechaRealizado)
          : undefined,
      },
      include: {
        equipo: {
          include: {
            tipoEquipo: true,
            sucursal: true,
          },
        },
      },
    });
  }

  async updatePdf(id: number, pdfUrl: string) {
    await this.findOne(id);

    return this.prisma.mantenimiento.update({
      where: { id },
      data: {
        pdfUrl,
        realizado: true,
        fechaRealizado: new Date(),
      },
    });
  }

  async updateMotivo(id: number, motivo: string) {
    await this.findOne(id);

    return this.prisma.mantenimiento.update({
      where: { id },
      data: {
        motivo,
        realizado: false,
      },
    });
  }

  async remove(id: number) {
    await this.findOne(id);

    return this.prisma.mantenimiento.delete({
      where: { id },
    });
  }
}
