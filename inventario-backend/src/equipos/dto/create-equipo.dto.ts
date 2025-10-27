import {
  IsString,
  IsInt,
  IsBoolean,
  IsOptional,
  IsDateString,
} from 'class-validator';

export class CreateEquipoDto {
  @IsString()
  numeroSerie: string;

  @IsString()
  marca: string;

  @IsString()
  modelo: string;

  @IsInt()
  tipoEquipoId: number;

  @IsInt()
  sucursalId: number;

  @IsOptional()
  @IsString()
  personaAsignada?: string;

  @IsOptional()
  @IsDateString()
  fechaAsignacion?: string;

  @IsOptional()
  @IsBoolean()
  asignado?: boolean;

  @IsOptional()
  @IsString()
  responsivaPdfUrl?: string;
}
