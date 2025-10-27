import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  await prisma.mantenimiento.deleteMany();
  await prisma.cargador.deleteMany();
  await prisma.modificacion.deleteMany();
  await prisma.historialAsignacion.deleteMany();
  await prisma.especificacion.deleteMany();
  await prisma.equipo.deleteMany();
  await prisma.sucursal.deleteMany();
  await prisma.tipoEquipo.deleteMany();

  const atizapan = await prisma.sucursal.create({
    data: { nombre: 'Atizapán' },
  });

  const queretaro = await prisma.sucursal.create({
    data: { nombre: 'Querétaro' },
  });

  const monterrey = await prisma.sucursal.create({
    data: { nombre: 'Monterrey' },
  });

  const sanLuis = await prisma.sucursal.create({
    data: { nombre: 'San Luis' },
  });

  const laptop = await prisma.tipoEquipo.create({
    data: { nombre: 'Laptop' },
  });

  const monitor = await prisma.tipoEquipo.create({
    data: { nombre: 'Monitor' },
  });

  const celular = await prisma.tipoEquipo.create({
    data: { nombre: 'Celular' },
  });

  await prisma.equipo.create({
    data: {
      numeroSerie: 'LAP001234',
      marca: 'Dell',
      modelo: 'Latitude 5520',
      tipoEquipoId: laptop.id,
      sucursalId: atizapan.id,
      personaAsignada: 'Juan Carlos Pérez',
      fechaAsignacion: new Date('2024-03-15'),
      asignado: true,
      especificaciones: {
        create: {
          procesador: 'Intel Core i7-1185G7',
          ram: '16GB DDR4',
          almacenamiento: '512GB SSD',
          sistemaOperativo: 'Windows 11 Pro',
          otros: 'Pantalla 15.6", Teclado retroiluminado',
        },
      },
      cargador: {
        create: {
          marca: 'Dell 65W USB-C',
          numeroSerie: 'CHRG-DEL-001234',
          esOriginal: true,
          fechaAsignacion: new Date('2024-03-15'),
        },
      },
      historial: {
        create: [
          {
            persona: 'María López',
            fechaAsignacion: new Date('2023-01-10'),
            fechaDevolucion: '14/03/2024',
            motivo: 'Cambio de área',
          },
          {
            persona: 'Juan Carlos Pérez',
            fechaAsignacion: new Date('2024-03-15'),
            fechaDevolucion: 'Actual',
            motivo: 'Asignación nueva',
          },
        ],
      },
      modificaciones: {
        create: [
          {
            fechaCambio: new Date('2023-06-20'),
            descripcionCambio: 'Disco Duro',
            numeroSerie: 'HDD-8829-XZ12',
          },
          {
            fechaCambio: new Date('2023-12-05'),
            descripcionCambio: 'RAM',
            numeroSerie: 'RAM-4456-DD89',
          },
        ],
      },
      mantenimientos: {
        create: [
          {
            semestre: '2024-1',
            realizado: true,
            fechaRealizado: new Date('2024-03-01'),
            pdfUrl: 'mantenimiento_LAP001234_2024-1.pdf',
          },
          {
            semestre: '2024-2',
            realizado: true,
            fechaRealizado: new Date('2024-09-15'),
            pdfUrl: 'mantenimiento_LAP001234_2024-2.pdf',
          },
          {
            semestre: '2025-1',
            realizado: false,
            motivo: 'Programado para próxima semana',
          },
        ],
      },
    },
  });

  await prisma.equipo.create({
    data: {
      numeroSerie: 'LAP002468',
      marca: 'HP',
      modelo: 'EliteBook 840',
      tipoEquipoId: laptop.id,
      sucursalId: sanLuis.id,
      personaAsignada: 'Ana Sofía Hernández',
      fechaAsignacion: new Date('2024-03-25'),
      asignado: true,
      especificaciones: {
        create: {
          procesador: 'Intel Core i5-1135G7',
          ram: '8GB DDR4',
          almacenamiento: '256GB SSD',
          sistemaOperativo: 'Windows 11 Pro',
        },
      },
      cargador: {
        create: {
          marca: 'HP 65W Smart',
          numeroSerie: 'CHRG-HP-002468',
          esOriginal: true,
          fechaAsignacion: new Date('2024-03-25'),
        },
      },
      historial: {
        create: {
          persona: 'Ana Sofía Hernández',
          fechaAsignacion: new Date('2024-03-25'),
          fechaDevolucion: 'Actual',
          motivo: 'Nueva contratación',
        },
      },
      modificaciones: {
        create: {
          fechaCambio: new Date('2024-04-10'),
          descripcionCambio: 'RAM',
          numeroSerie: 'RAM-9823-FF12',
        },
      },
      mantenimientos: {
        create: [
          {
            semestre: '2024-1',
            realizado: true,
            fechaRealizado: new Date('2024-03-05'),
            pdfUrl: 'mantenimiento_LAP002468_2024-1.pdf',
          },
          {
            semestre: '2024-2',
            realizado: false,
            motivo: 'Esperando piezas de reemplazo',
          },
          {
            semestre: '2025-1',
            realizado: false,
            motivo: 'Programado para próxima semana',
          },
        ],
      },
    },
  });

  await prisma.equipo.create({
    data: {
      numeroSerie: 'LAP003579',
      marca: 'Lenovo',
      modelo: 'ThinkPad X1',
      tipoEquipoId: laptop.id,
      sucursalId: monterrey.id,
      personaAsignada: null,
      fechaAsignacion: null,
      asignado: false,
      especificaciones: {
        create: {
          procesador: 'Intel Core i7-1165G7',
          ram: '16GB DDR4',
          almacenamiento: '512GB SSD',
          sistemaOperativo: 'Windows 11 Pro',
        },
      },
      cargador: {
        create: {
          marca: 'Lenovo 65W USB-C',
          numeroSerie: 'CHRG-LEN-003579',
          esOriginal: true,
          fechaAsignacion: new Date('2024-01-05'),
        },
      },
      historial: {
        create: {
          persona: 'Pedro Sánchez',
          fechaAsignacion: new Date('2024-01-05'),
          fechaDevolucion: '15/03/2024',
          motivo: 'Renuncia',
        },
      },
      modificaciones: {
        create: {
          fechaCambio: new Date('2024-02-20'),
          descripcionCambio: 'Disco Duro',
          numeroSerie: 'SSD-7734-QW90',
        },
      },
      mantenimientos: {
        create: [
          {
            semestre: '2024-1',
            realizado: true,
            fechaRealizado: new Date('2024-02-28'),
            pdfUrl: 'mantenimiento_LAP003579_2024-1.pdf',
          },
          {
            semestre: '2024-2',
            realizado: false,
            motivo: 'Equipo sin asignar, pendiente de revisión',
          },
          {
            semestre: '2025-1',
            realizado: false,
            motivo: 'Equipo sin asignar',
          },
        ],
      },
    },
  });

  await prisma.equipo.create({
    data: {
      numeroSerie: 'MON005678',
      marca: 'Samsung',
      modelo: '24" Full HD',
      tipoEquipoId: monitor.id,
      sucursalId: queretaro.id,
      personaAsignada: 'María González López',
      fechaAsignacion: new Date('2024-03-20'),
      asignado: true,
      especificaciones: {
        create: {
          resolucion: '1920x1080 Full HD',
          otros: 'Panel IPS, 75Hz, HDMI + DisplayPort',
        },
      },
      historial: {
        create: {
          persona: 'María González López',
          fechaAsignacion: new Date('2024-03-20'),
          fechaDevolucion: 'Actual',
          motivo: 'Nueva adquisición',
        },
      },
    },
  });

  await prisma.equipo.create({
    data: {
      numeroSerie: 'MON007890',
      marca: 'LG',
      modelo: 'UltraWide 29"',
      tipoEquipoId: monitor.id,
      sucursalId: atizapan.id,
      personaAsignada: 'Carlos Eduardo Ruiz',
      fechaAsignacion: new Date('2024-03-28'),
      asignado: true,
      especificaciones: {
        create: {
          resolucion: '2560x1080 UltraWide',
          otros: 'Panel IPS, HDR10, USB-C',
        },
      },
      historial: {
        create: [
          {
            persona: 'Pedro Sánchez',
            fechaAsignacion: new Date('2024-01-15'),
            fechaDevolucion: '27/03/2024',
            motivo: 'Cambio de sucursal',
          },
          {
            persona: 'Carlos Eduardo Ruiz',
            fechaAsignacion: new Date('2024-03-28'),
            fechaDevolucion: 'Actual',
            motivo: 'Reasignación',
          },
        ],
      },
    },
  });

  await prisma.equipo.create({
    data: {
      numeroSerie: 'MON008901',
      marca: 'Dell',
      modelo: '27" 4K',
      tipoEquipoId: monitor.id,
      sucursalId: sanLuis.id,
      personaAsignada: null,
      fechaAsignacion: null,
      asignado: false,
      especificaciones: {
        create: {
          resolucion: '3840x2160 4K UHD',
          otros: 'Panel IPS, USB-C, HDR',
        },
      },
    },
  });

  await prisma.equipo.create({
    data: {
      numeroSerie: 'CEL009876',
      marca: 'Apple',
      modelo: 'iPhone 13 Pro',
      tipoEquipoId: celular.id,
      sucursalId: monterrey.id,
      personaAsignada: 'Roberto Martínez',
      fechaAsignacion: new Date('2024-03-22'),
      asignado: true,
      especificaciones: {
        create: {
          almacenamiento: '256GB',
          sistemaOperativo: 'iOS 17',
          otros: 'Cámara triple, 5G, Face ID',
        },
      },
      historial: {
        create: [
          {
            persona: 'Carlos Ruiz',
            fechaAsignacion: new Date('2023-06-05'),
            fechaDevolucion: '21/03/2024',
            motivo: 'Fin de contrato',
          },
          {
            persona: 'Roberto Martínez',
            fechaAsignacion: new Date('2024-03-22'),
            fechaDevolucion: 'Actual',
            motivo: 'Reemplazo',
          },
        ],
      },
    },
  });

  await prisma.equipo.create({
    data: {
      numeroSerie: 'CEL001357',
      marca: 'Samsung',
      modelo: 'Galaxy S23',
      tipoEquipoId: celular.id,
      sucursalId: queretaro.id,
      personaAsignada: 'Lucía Fernández',
      fechaAsignacion: new Date('2024-03-30'),
      asignado: true,
      especificaciones: {
        create: {
          almacenamiento: '128GB',
          sistemaOperativo: 'Android 14',
          otros: 'Cámara 50MP, 5G, IP68',
        },
      },
      historial: {
        create: {
          persona: 'Lucía Fernández',
          fechaAsignacion: new Date('2024-03-30'),
          fechaDevolucion: 'Actual',
          motivo: 'Nueva asignación',
        },
      },
    },
  });

  await prisma.equipo.create({
    data: {
      numeroSerie: 'CEL002468',
      marca: 'Apple',
      modelo: 'iPhone 14',
      tipoEquipoId: celular.id,
      sucursalId: atizapan.id,
      personaAsignada: null,
      fechaAsignacion: null,
      asignado: false,
      especificaciones: {
        create: {
          almacenamiento: '128GB',
          sistemaOperativo: 'iOS 17',
          otros: 'Cámara dual, 5G',
        },
      },
    },
  });
}

main()
  .catch((e) => {
    console.error('❌ Error en seed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
