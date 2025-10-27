import {
  IsInt,
  IsString,
  IsBoolean,
  IsOptional,
  IsDateString,
} from 'class-validator';

export class CreateMantenimientoDto {
  @IsInt()
  equipoId: number;

  @IsString()
  semestre: string;

  @IsBoolean()
  realizado: boolean;

  @IsOptional()
  @IsString()
  motivo?: string;

  @IsOptional()
  @IsString()
  pdfUrl?: string;

  @IsOptional()
  @IsDateString()
  fechaRealizado?: string;
}
