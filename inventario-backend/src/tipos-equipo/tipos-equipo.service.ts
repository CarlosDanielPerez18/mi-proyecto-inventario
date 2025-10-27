import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class TiposEquipoService {
  constructor(private prisma: PrismaService) {}

  async findAll() {
    return this.prisma.tipoEquipo.findMany({
      include: {
        _count: {
          select: { equipos: true },
        },
      },
      orderBy: { nombre: 'asc' },
    });
  }

  async findOne(id: number) {
    return this.prisma.tipoEquipo.findUnique({
      where: { id },
      include: {
        equipos: true,
      },
    });
  }
}
