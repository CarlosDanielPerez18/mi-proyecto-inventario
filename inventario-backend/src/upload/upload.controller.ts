import {
  Controller,
  Post,
  UseInterceptors,
  UploadedFile,
  Body,
  BadRequestException,
  ParseFilePipe,
  MaxFileSizeValidator,
  FileTypeValidator,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { UploadService } from './upload.service';

@Controller('upload')
export class UploadController {
  constructor(private readonly uploadService: UploadService) {}

  @Post('responsiva')
  @UseInterceptors(FileInterceptor('file'))
  async uploadResponsiva(
    @UploadedFile(
      new ParseFilePipe({
        validators: [
          new MaxFileSizeValidator({ maxSize: 5 * 1024 * 1024 }), // 5MB
          new FileTypeValidator({ fileType: 'application/pdf' }),
        ],
      }),
    )
    file: Express.Multer.File,
    @Body('numeroSerie') numeroSerie: string,
  ) {
    if (!numeroSerie) {
      throw new BadRequestException('El número de serie es requerido');
    }

    const pdfUrl = await this.uploadService.uploadResponsivaPdf(
      file,
      numeroSerie,
    );

    return {
      message: 'Responsiva subida exitosamente',
      url: pdfUrl,
    };
  }

  @Post('mantenimiento')
  @UseInterceptors(FileInterceptor('file'))
  async uploadMantenimiento(
    @UploadedFile(
      new ParseFilePipe({
        validators: [
          new MaxFileSizeValidator({ maxSize: 5 * 1024 * 1024 }),
          new FileTypeValidator({ fileType: 'application/pdf' }),
        ],
      }),
    )
    file: Express.Multer.File,
    @Body('numeroSerie') numeroSerie: string,
    @Body('semestre') semestre: string,
  ) {
    if (!numeroSerie || !semestre) {
      throw new BadRequestException(
        'El número de serie y semestre son requeridos',
      );
    }

    const pdfUrl = await this.uploadService.uploadMantenimientoPdf(
      file,
      numeroSerie,
      semestre,
    );

    return {
      message: 'PDF de mantenimiento subido exitosamente',
      url: pdfUrl,
    };
  }
}
