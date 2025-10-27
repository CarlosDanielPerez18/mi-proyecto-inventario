-- CreateTable
CREATE TABLE "Sucursal" (
    "id" SERIAL NOT NULL,
    "nombre" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Sucursal_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "TipoEquipo" (
    "id" SERIAL NOT NULL,
    "nombre" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "TipoEquipo_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Equipo" (
    "id" SERIAL NOT NULL,
    "numeroSerie" TEXT NOT NULL,
    "marca" TEXT NOT NULL,
    "modelo" TEXT NOT NULL,
    "tipoEquipoId" INTEGER NOT NULL,
    "sucursalId" INTEGER NOT NULL,
    "personaAsignada" TEXT,
    "fechaAsignacion" TIMESTAMP(3),
    "asignado" BOOLEAN NOT NULL DEFAULT false,
    "responsivaPdfUrl" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Equipo_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Especificacion" (
    "id" SERIAL NOT NULL,
    "equipoId" INTEGER NOT NULL,
    "procesador" TEXT,
    "ram" TEXT,
    "almacenamiento" TEXT,
    "resolucion" TEXT,
    "sistemaOperativo" TEXT,
    "otros" TEXT,

    CONSTRAINT "Especificacion_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "HistorialAsignacion" (
    "id" SERIAL NOT NULL,
    "equipoId" INTEGER NOT NULL,
    "persona" TEXT NOT NULL,
    "fechaAsignacion" TIMESTAMP(3) NOT NULL,
    "fechaDevolucion" TEXT NOT NULL,
    "motivo" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "HistorialAsignacion_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Modificacion" (
    "id" SERIAL NOT NULL,
    "equipoId" INTEGER NOT NULL,
    "fechaCambio" TIMESTAMP(3) NOT NULL,
    "descripcionCambio" TEXT NOT NULL,
    "numeroSerie" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Modificacion_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Cargador" (
    "id" SERIAL NOT NULL,
    "equipoId" INTEGER NOT NULL,
    "marca" TEXT NOT NULL,
    "numeroSerie" TEXT NOT NULL,
    "esOriginal" BOOLEAN NOT NULL DEFAULT true,
    "fechaAsignacion" TIMESTAMP(3) NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Cargador_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Mantenimiento" (
    "id" SERIAL NOT NULL,
    "equipoId" INTEGER NOT NULL,
    "semestre" TEXT NOT NULL,
    "realizado" BOOLEAN NOT NULL DEFAULT false,
    "motivo" TEXT,
    "pdfUrl" TEXT,
    "fechaRealizado" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Mantenimiento_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Sucursal_nombre_key" ON "Sucursal"("nombre");

-- CreateIndex
CREATE UNIQUE INDEX "TipoEquipo_nombre_key" ON "TipoEquipo"("nombre");

-- CreateIndex
CREATE UNIQUE INDEX "Equipo_numeroSerie_key" ON "Equipo"("numeroSerie");

-- CreateIndex
CREATE INDEX "Equipo_numeroSerie_idx" ON "Equipo"("numeroSerie");

-- CreateIndex
CREATE INDEX "Equipo_tipoEquipoId_idx" ON "Equipo"("tipoEquipoId");

-- CreateIndex
CREATE INDEX "Equipo_sucursalId_idx" ON "Equipo"("sucursalId");

-- CreateIndex
CREATE UNIQUE INDEX "Especificacion_equipoId_key" ON "Especificacion"("equipoId");

-- CreateIndex
CREATE INDEX "HistorialAsignacion_equipoId_idx" ON "HistorialAsignacion"("equipoId");

-- CreateIndex
CREATE INDEX "Modificacion_equipoId_idx" ON "Modificacion"("equipoId");

-- CreateIndex
CREATE UNIQUE INDEX "Cargador_equipoId_key" ON "Cargador"("equipoId");

-- CreateIndex
CREATE UNIQUE INDEX "Cargador_numeroSerie_key" ON "Cargador"("numeroSerie");

-- CreateIndex
CREATE INDEX "Mantenimiento_equipoId_idx" ON "Mantenimiento"("equipoId");

-- CreateIndex
CREATE INDEX "Mantenimiento_semestre_idx" ON "Mantenimiento"("semestre");

-- CreateIndex
CREATE UNIQUE INDEX "Mantenimiento_equipoId_semestre_key" ON "Mantenimiento"("equipoId", "semestre");

-- AddForeignKey
ALTER TABLE "Equipo" ADD CONSTRAINT "Equipo_tipoEquipoId_fkey" FOREIGN KEY ("tipoEquipoId") REFERENCES "TipoEquipo"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Equipo" ADD CONSTRAINT "Equipo_sucursalId_fkey" FOREIGN KEY ("sucursalId") REFERENCES "Sucursal"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Especificacion" ADD CONSTRAINT "Especificacion_equipoId_fkey" FOREIGN KEY ("equipoId") REFERENCES "Equipo"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "HistorialAsignacion" ADD CONSTRAINT "HistorialAsignacion_equipoId_fkey" FOREIGN KEY ("equipoId") REFERENCES "Equipo"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Modificacion" ADD CONSTRAINT "Modificacion_equipoId_fkey" FOREIGN KEY ("equipoId") REFERENCES "Equipo"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Cargador" ADD CONSTRAINT "Cargador_equipoId_fkey" FOREIGN KEY ("equipoId") REFERENCES "Equipo"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Mantenimiento" ADD CONSTRAINT "Mantenimiento_equipoId_fkey" FOREIGN KEY ("equipoId") REFERENCES "Equipo"("id") ON DELETE CASCADE ON UPDATE CASCADE;
