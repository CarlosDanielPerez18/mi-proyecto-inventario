import { IsString, IsOptional } from 'class-validator';

export class CreateEspecificacionDto {
  @IsOptional()
  @IsString()
  procesador?: string;

  @IsOptional()
  @IsString()
  ram?: string;

  @IsOptional()
  @IsString()
  almacenamiento?: string;

  @IsOptional()
  @IsString()
  resolucion?: string;

  @IsOptional()
  @IsString()
  sistemaOperativo?: string;

  @IsOptional()
  @IsString()
  otros?: string;
}
