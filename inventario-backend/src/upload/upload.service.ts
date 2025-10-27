import { Injectable } from '@nestjs/common';
import { writeFile, mkdir } from 'fs/promises';
import { join } from 'path';
import { existsSync } from 'fs';

@Injectable()
export class UploadService {
  private readonly uploadsPath = join(process.cwd(), 'uploads');

  async uploadResponsivaPdf(
    file: Express.Multer.File,
    numeroSerie: string,
  ): Promise<string> {
    const responsivePath = join(this.uploadsPath, 'responsivas');

    // Crear directorio si no existe
    if (!existsSync(responsivePath)) {
      await mkdir(responsivePath, { recursive: true });
    }

    // Generar nombre único
    const timestamp = Date.now();
    const filename = `responsiva_${numeroSerie}_${timestamp}.pdf`;
    const filepath = join(responsivePath, filename);

    // Guardar archivo
    await writeFile(filepath, file.buffer);

    // Retornar URL relativa
    return `/uploads/responsivas/${filename}`;
  }

  async uploadMantenimientoPdf(
    file: Express.Multer.File,
    numeroSerie: string,
    semestre: string,
  ): Promise<string> {
    const mantenimientoPath = join(this.uploadsPath, 'mantenimientos');

    // Crear directorio si no existe
    if (!existsSync(mantenimientoPath)) {
      await mkdir(mantenimientoPath, { recursive: true });
    }

    // Generar nombre único
    const timestamp = Date.now();
    const filename = `mantenimiento_${numeroSerie}_${semestre}_${timestamp}.pdf`;
    const filepath = join(mantenimientoPath, filename);

    // Guardar archivo
    await writeFile(filepath, file.buffer);

    // Retornar URL relativa
    return `/uploads/mantenimientos/${filename}`;
  }
}
