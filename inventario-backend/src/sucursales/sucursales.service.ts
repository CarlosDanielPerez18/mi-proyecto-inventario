import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class SucursalesService {
  constructor(private prisma: PrismaService) {}

  async findAll() {
    return this.prisma.sucursal.findMany({
      include: {
        _count: {
          select: { equipos: true },
        },
      },
      orderBy: { nombre: 'asc' },
    });
  }

  async findOne(id: number) {
    return this.prisma.sucursal.findUnique({
      where: { id },
      include: {
        equipos: {
          include: {
            tipoEquipo: true,
          },
        },
      },
    });
  }
}
