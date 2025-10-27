import {
  IsOptional,
  IsNumberString,
  IsBooleanString,
  IsString,
} from 'class-validator';

export class FilterEquipoDto {
  @IsOptional()
  @IsNumberString()
  tipoEquipoId?: string;

  @IsOptional()
  @IsNumberString()
  sucursalId?: string;

  @IsOptional()
  @IsBooleanString()
  asignado?: string;

  @IsOptional()
  @IsString()
  numeroSerie?: string;
}
