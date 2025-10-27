import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Search, FileText, Eye, History, Wrench, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import { useNavigation } from '../context/NavigationContext';
import { type Equipo } from '../services/equipos.service';
import { useEquipos } from '../hooks/useEquipos';
import { useSucursales } from '../hooks/useSucursales';
import { useTiposEquipo } from '../hooks/useTiposEquipo';
import {
  filtroEquiposSchema,
  type FiltroEquiposFormData,
} from '../schemas/equipos.schema';

export default function InventarioEquipos() {
  const { navigateTo } = useNavigation();
  const { equipos, loading: loadingEquipos, refetch } = useEquipos();
  const { sucursales, loading: loadingSucursales } = useSucursales();
  const { tiposEquipo, loading: loadingTipos } = useTiposEquipo();

  const [filteredData, setFilteredData] = useState<Equipo[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [especsOpen, setEspecsOpen] = useState(false);
  const [historialOpen, setHistorialOpen] = useState(false);
  const [modificacionesOpen, setModificacionesOpen] = useState(false);
  const [cargadorOpen, setCargadorOpen] = useState(false);
  const [selectedEquipo, setSelectedEquipo] = useState<Equipo | null>(null);
  const itemsPerPage = 6;

  const { register, watch, setValue, reset, handleSubmit } =
    useForm<FiltroEquiposFormData>({
      resolver: zodResolver(filtroEquiposSchema),
      defaultValues: {
        serie: '',
        tipo: '',
        sucursal: '',
        asignado: 'ambas',
      },
    });

  // const serie = watch('serie');
  const tipo = watch('tipo');
  const sucursal = watch('sucursal');
  const asignado = watch('asignado');

  React.useEffect(() => {
    if (equipos.length > 0 && filteredData.length === 0) {
      setFilteredData(equipos);
    }
  }, [equipos]);

  const onSearch = async (data: FiltroEquiposFormData) => {
    try {
      const filters: any = {};

      if (data.tipo && data.tipo !== '' && data.tipo !== 'todos') {
        const tipoSeleccionado = tiposEquipo.find(t => t.nombre === data.tipo);
        if (tipoSeleccionado) {
          filters.tipoEquipoId = tipoSeleccionado.id;
        }
      }

      if (data.sucursal && data.sucursal !== '' && data.sucursal !== 'todas') {
        const sucursalSeleccionada = sucursales.find(
          s => s.nombre === data.sucursal,
        );
        if (sucursalSeleccionada) {
          filters.sucursalId = sucursalSeleccionada.id;
        }
      }

      if (data.asignado === 'si') {
        filters.asignado = true;
      } else if (data.asignado === 'no') {
        filters.asignado = false;
      }

      if (data.serie) {
        filters.numeroSerie = data.serie;
      }

      const result = await refetch(filters);
      setFilteredData(result);
      setCurrentPage(1);
    } catch (error) {
      console.error('Error filtrando equipos:', error);
    }
  };

  const handleClearFilters = () => {
    reset();
    setFilteredData(equipos);
    setCurrentPage(1);
  };

  const getTipoBadgeColor = (tipo: string) => {
    switch (tipo) {
      case 'Laptop':
        return 'bg-blue-100 text-blue-700 hover:bg-blue-100';
      case 'Monitor':
        return 'bg-green-100 text-green-700 hover:bg-green-100';
      case 'Celular':
        return 'bg-purple-100 text-purple-700 hover:bg-purple-100';
      default:
        return 'bg-gray-100 text-gray-700 hover:bg-gray-100';
    }
  };

  const handleVerEspecificaciones = (equipo: Equipo) => {
    setSelectedEquipo(equipo);
    setEspecsOpen(true);
  };

  const handleVerHistorial = (equipo: Equipo) => {
    setSelectedEquipo(equipo);
    setHistorialOpen(true);
  };

  const handleVerModificaciones = (equipo: Equipo) => {
    setSelectedEquipo(equipo);
    setModificacionesOpen(true);
  };

  const handleVerCargador = (equipo: Equipo) => {
    setSelectedEquipo(equipo);
    setCargadorOpen(true);
  };

  const tieneModificaciones = (tipo: string) => {
    return tipo === 'Laptop';
  };

  const tieneCargador = (tipo: string) => {
    return tipo === 'Laptop';
  };

  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentItems = filteredData.slice(startIndex, endIndex);

  const loading = loadingEquipos || loadingSucursales || loadingTipos;

  if (loading) {
    return (
      <div className='min-h-screen bg-gray-50 flex items-center justify-center'>
        <div className='text-center'>
          <div className='animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500 mx-auto'></div>
          <p className='mt-4 text-gray-600'>Cargando inventario...</p>
        </div>
      </div>
    );
  }

  return (
    <TooltipProvider>
      <div className='min-h-screen bg-gray-50 p-6'>
        <div className='max-w-7xl mx-auto'>
          <div className='bg-white rounded-lg shadow-sm p-6 mb-6'>
            <div className='flex justify-between items-center'>
              <div>
                <h1 className='text-3xl font-bold text-gray-900 mb-2'>
                  Inventario de Equipos
                </h1>
                <p className='text-gray-600'>
                  Control de equipos asignados a empleados
                </p>
              </div>
              <Button
                onClick={() => navigateTo('mantenimiento')}
                className='bg-blue-600 hover:bg-blue-700 text-white'
              >
                <Wrench className='w-4 h-4 mr-2' />
                Ir a Mantenimiento
              </Button>
            </div>
          </div>

          <div className='bg-white rounded-lg shadow-sm p-6 mb-6'>
            <h2 className='text-xl font-semibold text-gray-900 mb-4'>
              Filtros
            </h2>

            <form onSubmit={handleSubmit(onSearch)}>
              <div className='grid grid-cols-1 md:grid-cols-5 gap-4 mb-4'>
                <div>
                  <label className='block text-sm font-medium text-gray-700 mb-2'>
                    Número de Serie
                  </label>
                  <Input
                    {...register('serie')}
                    placeholder='Ingrese número de serie'
                    className='w-full'
                  />
                </div>

                <div>
                  <label className='block text-sm font-medium text-gray-700 mb-2'>
                    Tipo de Equipo
                  </label>
                  <Select
                    value={tipo}
                    onValueChange={value => setValue('tipo', value)}
                  >
                    <SelectTrigger className='w-full'>
                      <SelectValue placeholder='Seleccionar tipo' />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value='todos'>Todos</SelectItem>
                      {tiposEquipo.map(t => (
                        <SelectItem key={t.id} value={t.nombre}>
                          {t.nombre}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <label className='block text-sm font-medium text-gray-700 mb-2'>
                    Sucursal
                  </label>
                  <Select
                    value={sucursal}
                    onValueChange={value => setValue('sucursal', value)}
                  >
                    <SelectTrigger className='w-full'>
                      <SelectValue placeholder='Seleccionar sucursal' />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value='todas'>Todas</SelectItem>
                      {sucursales.map(s => (
                        <SelectItem key={s.id} value={s.nombre}>
                          {s.nombre}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <label className='block text-sm font-medium text-gray-700 mb-2'>
                    Asignada
                  </label>
                  <Select
                    value={asignado}
                    onValueChange={value =>
                      setValue('asignado', value as 'ambas' | 'si' | 'no')
                    }
                  >
                    <SelectTrigger className='w-full'>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value='ambas'>Ambas</SelectItem>
                      <SelectItem value='si'>Sí</SelectItem>
                      <SelectItem value='no'>No</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className='flex items-end'>
                  <Button
                    type='submit'
                    className='w-full bg-orange-500 hover:bg-orange-600 text-white'
                  >
                    <Search className='w-4 h-4 mr-2' />
                    Buscar
                  </Button>
                </div>
              </div>
            </form>

            <Button
              onClick={handleClearFilters}
              variant='outline'
              className='text-gray-700'
            >
              Limpiar Filtros
            </Button>
          </div>

          <div className='bg-white rounded-lg shadow-sm overflow-hidden'>
            <div className='overflow-x-auto'>
              <table className='w-full'>
                <thead>
                  <tr className='bg-orange-500'>
                    <th className='px-6 py-3 text-left text-xs font-bold text-white uppercase tracking-wider'>
                      TIPO DE EQUIPO
                    </th>
                    <th className='px-6 py-3 text-left text-xs font-bold text-white uppercase tracking-wider'>
                      SUCURSAL
                    </th>
                    <th className='px-6 py-3 text-left text-xs font-bold text-white uppercase tracking-wider'>
                      PERSONA ASIGNADA
                    </th>
                    <th className='px-6 py-3 text-left text-xs font-bold text-white uppercase tracking-wider'>
                      NÚMERO DE SERIE
                    </th>
                    <th className='px-6 py-3 text-left text-xs font-bold text-white uppercase tracking-wider'>
                      MARCA/MODELO
                    </th>
                    <th className='px-6 py-3 text-left text-xs font-bold text-white uppercase tracking-wider'>
                      FECHA ASIGNACIÓN
                    </th>
                    <th className='px-6 py-3 text-left text-xs font-bold text-white uppercase tracking-wider'>
                      CARGADOR
                    </th>
                    <th className='px-6 py-3 text-left text-xs font-bold text-white uppercase tracking-wider'>
                      ESPECIFICACIONES
                    </th>
                    <th className='px-6 py-3 text-left text-xs font-bold text-white uppercase tracking-wider'>
                      HISTORIAL
                    </th>
                    <th className='px-6 py-3 text-left text-xs font-bold text-white uppercase tracking-wider'>
                      MODIFICACIONES
                    </th>
                    <th className='px-6 py-3 text-left text-xs font-bold text-white uppercase tracking-wider'>
                      RESPONSIVA PDF
                    </th>
                  </tr>
                </thead>
                <tbody className='bg-white divide-y divide-gray-200'>
                  {currentItems.map(equipo => (
                    <tr
                      key={equipo.id}
                      className='hover:bg-gray-50 transition-colors'
                    >
                      <td className='px-6 py-4 whitespace-nowrap'>
                        <Badge
                          className={getTipoBadgeColor(
                            equipo.tipoEquipo.nombre,
                          )}
                        >
                          {equipo.tipoEquipo.nombre}
                        </Badge>
                      </td>
                      <td className='px-6 py-4 whitespace-nowrap text-sm text-gray-700'>
                        {equipo.sucursal.nombre}
                      </td>
                      <td className='px-6 py-4 whitespace-nowrap text-sm text-gray-700'>
                        {equipo.personaAsignada || (
                          <Badge className='bg-gray-100 text-gray-500'>
                            Sin asignar
                          </Badge>
                        )}
                      </td>
                      <td className='px-6 py-4 whitespace-nowrap text-sm font-mono text-gray-700'>
                        {equipo.numeroSerie}
                      </td>
                      <td className='px-6 py-4 whitespace-nowrap text-sm text-gray-700'>
                        {equipo.marca} {equipo.modelo}
                      </td>
                      <td className='px-6 py-4 whitespace-nowrap text-sm text-gray-700'>
                        {equipo.fechaAsignacion
                          ? new Date(equipo.fechaAsignacion).toLocaleDateString(
                              'es-MX',
                            )
                          : '-'}
                      </td>
                      <td className='px-6 py-4 whitespace-nowrap'>
                        {tieneCargador(equipo.tipoEquipo.nombre) ? (
                          <Button
                            variant='ghost'
                            size='sm'
                            className='text-yellow-600 hover:text-yellow-700 hover:bg-yellow-50'
                            onClick={() => handleVerCargador(equipo)}
                          >
                            <Zap className='w-4 h-4 mr-1' />
                            Ver
                          </Button>
                        ) : (
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <Button
                                variant='ghost'
                                size='sm'
                                className='text-gray-400 cursor-not-allowed'
                                disabled
                              >
                                <Zap className='w-4 h-4 mr-1' />
                                Ver
                              </Button>
                            </TooltipTrigger>
                            <TooltipContent>
                              <p>Este tipo de equipo no tiene cargador</p>
                            </TooltipContent>
                          </Tooltip>
                        )}
                      </td>
                      <td className='px-6 py-4 whitespace-nowrap'>
                        <Button
                          variant='ghost'
                          size='sm'
                          className='text-green-600 hover:text-green-700 hover:bg-green-50'
                          onClick={() => handleVerEspecificaciones(equipo)}
                        >
                          <Eye className='w-4 h-4 mr-1' />
                          Ver
                        </Button>
                      </td>
                      <td className='px-6 py-4 whitespace-nowrap'>
                        <Button
                          variant='ghost'
                          size='sm'
                          className='text-purple-600 hover:text-purple-700 hover:bg-purple-50'
                          onClick={() => handleVerHistorial(equipo)}
                        >
                          <History className='w-4 h-4 mr-1' />
                          Ver
                        </Button>
                      </td>
                      <td className='px-6 py-4 whitespace-nowrap'>
                        {tieneModificaciones(equipo.tipoEquipo.nombre) ? (
                          <Button
                            variant='ghost'
                            size='sm'
                            className='text-amber-600 hover:text-amber-700 hover:bg-amber-50'
                            onClick={() => handleVerModificaciones(equipo)}
                          >
                            <Wrench className='w-4 h-4 mr-1' />
                            Ver
                          </Button>
                        ) : (
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <Button
                                variant='ghost'
                                size='sm'
                                className='text-gray-400 cursor-not-allowed'
                                disabled
                              >
                                <Wrench className='w-4 h-4 mr-1' />
                                Ver
                              </Button>
                            </TooltipTrigger>
                            <TooltipContent>
                              <p>Este tipo de equipo no tiene modificaciones</p>
                            </TooltipContent>
                          </Tooltip>
                        )}
                      </td>
                      <td className='px-6 py-4 whitespace-nowrap'>
                        {equipo.asignado ? (
                          equipo.responsivaPdfUrl ? (
                            <Button
                              variant='ghost'
                              size='sm'
                              className='text-blue-600 hover:text-blue-700 hover:bg-blue-50'
                              onClick={() =>
                                window.open(
                                  `http://localhost:3001${equipo.responsivaPdfUrl}`,
                                  '_blank',
                                )
                              }
                            >
                              <FileText className='w-4 h-4 mr-1' />
                              Ver PDF
                            </Button>
                          ) : (
                            <Button
                              variant='ghost'
                              size='sm'
                              className='text-blue-600 hover:text-blue-700 hover:bg-blue-50'
                              onClick={() =>
                                alert('Upload de responsiva pendiente')
                              }
                            >
                              <FileText className='w-4 h-4 mr-1' />
                              Subir
                            </Button>
                          )
                        ) : (
                          <span className='text-gray-400 text-sm'>-</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Paginación */}
            <div className='flex items-center justify-between px-6 py-4 border-t bg-gray-50'>
              <div className='text-sm text-gray-600'>
                Mostrando {startIndex + 1}-
                {Math.min(endIndex, filteredData.length)} de{' '}
                {filteredData.length} registros
              </div>
              <div className='flex gap-2'>
                <Button
                  variant='outline'
                  size='sm'
                  onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                  disabled={currentPage === 1}
                >
                  Anterior
                </Button>
                {[...Array(totalPages)].map((_, i) => (
                  <Button
                    key={i + 1}
                    variant={currentPage === i + 1 ? 'default' : 'outline'}
                    size='sm'
                    onClick={() => setCurrentPage(i + 1)}
                    className={
                      currentPage === i + 1
                        ? 'bg-orange-500 hover:bg-orange-600 text-white'
                        : ''
                    }
                  >
                    {i + 1}
                  </Button>
                ))}
                <Button
                  variant='outline'
                  size='sm'
                  onClick={() =>
                    setCurrentPage(p => Math.min(totalPages, p + 1))
                  }
                  disabled={currentPage === totalPages}
                >
                  Siguiente
                </Button>
              </div>
            </div>
          </div>

          {/* CARDS */}
          <Dialog open={cargadorOpen} onOpenChange={setCargadorOpen}>
            <DialogContent className='max-w-md'>
              <DialogHeader>
                <DialogTitle className='text-2xl font-bold flex items-center gap-2'>
                  <Zap className='w-6 h-6 text-yellow-600' />
                  Información del Cargador
                </DialogTitle>
                <DialogDescription>
                  {selectedEquipo?.marca} {selectedEquipo?.modelo} -{' '}
                  {selectedEquipo?.numeroSerie}
                </DialogDescription>
              </DialogHeader>
              <div className='mt-4'>
                {selectedEquipo?.cargador ? (
                  <div className='bg-yellow-50 border border-yellow-200 rounded-lg p-6 space-y-4'>
                    <div>
                      <p className='text-sm font-semibold text-gray-600'>
                        Marca del Cargador
                      </p>
                      <p className='text-base text-gray-900 mt-1'>
                        {selectedEquipo.cargador.marca}
                      </p>
                    </div>
                    <div>
                      <p className='text-sm font-semibold text-gray-600'>
                        Número de Serie
                      </p>
                      <p className='text-base font-mono text-gray-900 mt-1'>
                        {selectedEquipo.cargador.numeroSerie}
                      </p>
                    </div>
                    <div>
                      <p className='text-sm font-semibold text-gray-600'>
                        Tipo
                      </p>
                      <Badge
                        className={
                          selectedEquipo.cargador.esOriginal
                            ? 'bg-green-100 text-green-700 mt-1'
                            : 'bg-orange-100 text-orange-700 mt-1'
                        }
                      >
                        {selectedEquipo.cargador.esOriginal
                          ? 'Original'
                          : 'Reemplazo'}
                      </Badge>
                    </div>
                    <div>
                      <p className='text-sm font-semibold text-gray-600'>
                        Fecha de Asignación
                      </p>
                      <p className='text-base text-gray-900 mt-1'>
                        {new Date(
                          selectedEquipo.cargador.fechaAsignacion,
                        ).toLocaleDateString('es-MX')}
                      </p>
                    </div>
                  </div>
                ) : (
                  <p className='text-gray-500 text-center py-8'>
                    No hay información de cargador disponible
                  </p>
                )}
              </div>
            </DialogContent>
          </Dialog>

          <Dialog open={especsOpen} onOpenChange={setEspecsOpen}>
            <DialogContent className='max-w-2xl'>
              <DialogHeader>
                <DialogTitle className='text-2xl font-bold'>
                  Especificaciones del Equipo
                </DialogTitle>
                <DialogDescription>
                  {selectedEquipo?.marca} {selectedEquipo?.modelo} -{' '}
                  {selectedEquipo?.numeroSerie}
                </DialogDescription>
              </DialogHeader>
              <div className='space-y-4 mt-4'>
                {selectedEquipo?.especificaciones && (
                  <div className='grid grid-cols-1 gap-4'>
                    {selectedEquipo.especificaciones.procesador && (
                      <div className='border-b pb-3'>
                        <p className='text-sm font-semibold text-gray-600'>
                          Procesador
                        </p>
                        <p className='text-base text-gray-900'>
                          {selectedEquipo.especificaciones.procesador}
                        </p>
                      </div>
                    )}
                    {selectedEquipo.especificaciones.ram && (
                      <div className='border-b pb-3'>
                        <p className='text-sm font-semibold text-gray-600'>
                          Memoria RAM
                        </p>
                        <p className='text-base text-gray-900'>
                          {selectedEquipo.especificaciones.ram}
                        </p>
                      </div>
                    )}
                    {selectedEquipo.especificaciones.almacenamiento && (
                      <div className='border-b pb-3'>
                        <p className='text-sm font-semibold text-gray-600'>
                          Almacenamiento
                        </p>
                        <p className='text-base text-gray-900'>
                          {selectedEquipo.especificaciones.almacenamiento}
                        </p>
                      </div>
                    )}
                    {selectedEquipo.especificaciones.resolucion && (
                      <div className='border-b pb-3'>
                        <p className='text-sm font-semibold text-gray-600'>
                          Resolución
                        </p>
                        <p className='text-base text-gray-900'>
                          {selectedEquipo.especificaciones.resolucion}
                        </p>
                      </div>
                    )}
                    {selectedEquipo.especificaciones.sistemaOperativo && (
                      <div className='border-b pb-3'>
                        <p className='text-sm font-semibold text-gray-600'>
                          Sistema Operativo
                        </p>
                        <p className='text-base text-gray-900'>
                          {selectedEquipo.especificaciones.sistemaOperativo}
                        </p>
                      </div>
                    )}
                    {selectedEquipo.especificaciones.otros && (
                      <div className='pb-3'>
                        <p className='text-sm font-semibold text-gray-600'>
                          Otros Detalles
                        </p>
                        <p className='text-base text-gray-900'>
                          {selectedEquipo.especificaciones.otros}
                        </p>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </DialogContent>
          </Dialog>

          <Dialog open={historialOpen} onOpenChange={setHistorialOpen}>
            <DialogContent className='max-w-3xl'>
              <DialogHeader>
                <DialogTitle className='text-2xl font-bold'>
                  Historial del Equipo
                </DialogTitle>
                <DialogDescription>
                  {selectedEquipo?.marca} {selectedEquipo?.modelo} -{' '}
                  {selectedEquipo?.numeroSerie}
                </DialogDescription>
              </DialogHeader>
              <div className='mt-4'>
                {selectedEquipo?.historial &&
                selectedEquipo.historial.length > 0 ? (
                  <div className='space-y-4'>
                    {selectedEquipo.historial.map(
                      (registro: any, index: number) => (
                        <div
                          key={index}
                          className='border rounded-lg p-4 bg-gray-50'
                        >
                          <div className='grid grid-cols-2 gap-4'>
                            <div>
                              <p className='text-sm font-semibold text-gray-600'>
                                Persona Asignada
                              </p>
                              <p className='text-base text-gray-900'>
                                {registro.persona}
                              </p>
                            </div>
                            <div>
                              <p className='text-sm font-semibold text-gray-600'>
                                Motivo
                              </p>
                              <p className='text-base text-gray-900'>
                                {registro.motivo}
                              </p>
                            </div>
                            <div>
                              <p className='text-sm font-semibold text-gray-600'>
                                Fecha Asignación
                              </p>
                              <p className='text-base text-gray-900'>
                                {new Date(
                                  registro.fechaAsignacion,
                                ).toLocaleDateString('es-MX')}
                              </p>
                            </div>
                            <div>
                              <p className='text-sm font-semibold text-gray-600'>
                                Fecha Devolución
                              </p>
                              <p className='text-base text-gray-900'>
                                <Badge
                                  className={
                                    registro.fechaDevolucion === 'Actual'
                                      ? 'bg-green-100 text-green-700'
                                      : 'bg-gray-100 text-gray-700'
                                  }
                                >
                                  {registro.fechaDevolucion}
                                </Badge>
                              </p>
                            </div>
                          </div>
                        </div>
                      ),
                    )}
                  </div>
                ) : (
                  <p className='text-gray-500 text-center py-8'>
                    No hay historial disponible
                  </p>
                )}
              </div>
            </DialogContent>
          </Dialog>

          <Dialog
            open={modificacionesOpen}
            onOpenChange={setModificacionesOpen}
          >
            <DialogContent className='max-w-3xl'>
              <DialogHeader>
                <DialogTitle className='text-2xl font-bold'>
                  Modificaciones del Equipo
                </DialogTitle>
                <DialogDescription>
                  {selectedEquipo?.marca} {selectedEquipo?.modelo} -{' '}
                  {selectedEquipo?.numeroSerie}
                </DialogDescription>
              </DialogHeader>
              <div className='mt-4'>
                {selectedEquipo?.modificaciones &&
                selectedEquipo.modificaciones.length > 0 ? (
                  <div className='space-y-4'>
                    {selectedEquipo.modificaciones.map(
                      (mod: any, index: number) => (
                        <div
                          key={index}
                          className='border rounded-lg p-4 bg-amber-50'
                        >
                          <div className='grid grid-cols-2 gap-4'>
                            <div>
                              <p className='text-sm font-semibold text-gray-600'>
                                Fecha del Cambio
                              </p>
                              <p className='text-base text-gray-900'>
                                {new Date(mod.fechaCambio).toLocaleDateString(
                                  'es-MX',
                                )}
                              </p>
                            </div>
                            <div>
                              <p className='text-sm font-semibold text-gray-600'>
                                Descripción del Cambio
                              </p>
                              <p className='text-base text-gray-900'>
                                {mod.descripcionCambio}
                              </p>
                            </div>
                            <div className='col-span-2'>
                              <p className='text-sm font-semibold text-gray-600'>
                                Número de Serie
                              </p>
                              <p className='text-base font-mono text-gray-900'>
                                {mod.numeroSerie}
                              </p>
                            </div>
                          </div>
                        </div>
                      ),
                    )}
                  </div>
                ) : (
                  <p className='text-gray-500 text-center py-8'>
                    No hay modificaciones registradas
                  </p>
                )}
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>
    </TooltipProvider>
  );
}
