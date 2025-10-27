import { IsOptional, IsBoolean, IsString, IsInt } from 'class-validator';
import { Transform } from 'class-transformer';

export class FilterMantenimientoDto {
  @IsOptional()
  @Transform(({ value }) => parseInt(value))
  @IsInt()
  equipoId?: number;

  @IsOptional()
  @IsString()
  semestre?: string;

  @IsOptional()
  @Transform(({ value }) => value === 'true')
  @IsBoolean()
  realizado?: boolean;

  @IsOptional()
  @Transform(({ value }) => parseInt(value))
  @IsInt()
  sucursalId?: number;
}
