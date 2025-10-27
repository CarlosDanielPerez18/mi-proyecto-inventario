import { IsString, IsBoolean, IsDateString } from 'class-validator';

export class CreateCargadorDto {
  @IsString()
  marca: string;

  @IsString()
  numeroSerie: string;

  @IsBoolean()
  esOriginal: boolean;

  @IsDateString()
  fechaAsignacion: string;
}
