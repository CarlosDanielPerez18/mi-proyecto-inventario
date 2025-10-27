import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { ConfigModule } from '@nestjs/config';
import { AppService } from './app.service';
import { PrismaModule } from './prisma/prisma.module';
import { EquiposModule } from './equipos/equipos.module';
import { MantenimientoModule } from './mantenimiento/mantenimiento.module';
import { SucursalesModule } from './sucursales/sucursales.module';
import { TiposEquipoModule } from './tipos-equipo/tipos-equipo.module';
import { UploadModule } from './upload/upload.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    PrismaModule,
    EquiposModule,
    MantenimientoModule,
    SucursalesModule,
    TiposEquipoModule,
    UploadModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
