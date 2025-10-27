import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Search, Upload, Home } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
import { Textarea } from '@/components/ui/textarea';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { useNavigation } from '../context/NavigationContext';
import {
  mantenimientoService,
  type Mantenimiento,
} from '../services/mantenimiento.service';
import { useMantenimientos } from '../hooks/useMantenimientos';
import { useSucursales } from '../hooks/useSucursales';
import {
  filtroMantenimientoSchema,
  type FiltroMantenimientoFormData,
  motivoMantenimientoSchema,
  type MotivoMantenimientoFormData,
} from '../schemas/mantenimiento.schema';

const semestresDisponibles = ['2024-1', '2024-2', '2025-1'];

export default function MantenimientoLaptops() {
  const { navigateTo } = useNavigation();
  const {
    mantenimientos,
    loading: loadingMantenimientos,
    refetch,
  } = useMantenimientos();
  const { sucursales, loading: loadingSucursales } = useSucursales();

  const [filteredData, setFilteredData] = useState<Mantenimiento[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedMantenimiento, setSelectedMantenimiento] =
    useState<Mantenimiento | null>(null);
  const [motivoOpen, setMotivoOpen] = useState(false);
  const [uploadOpen, setUploadOpen] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const itemsPerPage = 10;

  const {
    watch,
    setValue,
    reset: resetFiltros,
    handleSubmit: handleSubmitFiltros,
  } = useForm<FiltroMantenimientoFormData>({
    resolver: zodResolver(filtroMantenimientoSchema),
    defaultValues: {
      sucursal: 'todas',
      estado: 'todos',
      semestre: '2024-2',
    },
  });

  const {
    register: registerMotivo,
    handleSubmit: handleSubmitMotivo,
    formState: { errors: errorsMotivo },
    reset: resetMotivo,
  } = useForm<MotivoMantenimientoFormData>({
    resolver: zodResolver(motivoMantenimientoSchema),
  });

  const sucursal = watch('sucursal');
  const estado = watch('estado');
  const semestre = watch('semestre');

  React.useEffect(() => {
    if (mantenimientos.length > 0 && filteredData.length === 0) {
      setFilteredData(mantenimientos);
    }
  }, [mantenimientos]);

  const onSearch = async (data: FiltroMantenimientoFormData) => {
    try {
      const filters: any = {};

      if (data.sucursal && data.sucursal !== 'todas') {
        const sucursalSeleccionada = sucursales.find(
          s => s.nombre === data.sucursal,
        );
        if (sucursalSeleccionada) {
          filters.sucursalId = sucursalSeleccionada.id;
        }
      }

      if (data.estado === 'realizado') {
        filters.realizado = true;
      } else if (data.estado === 'pendiente') {
        filters.realizado = false;
      }

      if (data.semestre && data.semestre !== 'todos') {
        filters.semestre = data.semestre;
      }

      const result = await refetch(filters);
      setFilteredData(result);
      setCurrentPage(1);
    } catch (error) {
      console.error('Error filtrando mantenimientos:', error);
    }
  };

  const handleClearFilters = () => {
    resetFiltros();
    setFilteredData(mantenimientos);
    setCurrentPage(1);
  };

  const handleCheckboxChange = async (id: number, checked: boolean) => {
    try {
      await mantenimientoService.toggleRealizado(id, checked);

      const updatedData = filteredData.map(item =>
        item.id === id ? { ...item, realizado: checked } : item,
      );
      setFilteredData(updatedData);

      if (!checked) {
        const mantenimiento = updatedData.find(item => item.id === id);
        if (mantenimiento) {
          setSelectedMantenimiento(mantenimiento);
          setMotivoOpen(true);
        }
      }
    } catch (error) {
      console.error('Error actualizando mantenimiento:', error);
    }
  };

  const onMotivoSubmit = async (data: MotivoMantenimientoFormData) => {
    if (selectedMantenimiento) {
      try {
        await mantenimientoService.updateMotivo(
          selectedMantenimiento.id,
          data.motivo,
        );

        const updatedData = filteredData.map(item =>
          item.id === selectedMantenimiento.id
            ? { ...item, motivo: data.motivo }
            : item,
        );
        setFilteredData(updatedData);

        setMotivoOpen(false);
        resetMotivo();
      } catch (error) {
        console.error('Error guardando motivo:', error);
      }
    }
  };

  const handleUploadPDF = (mantenimiento: Mantenimiento) => {
    setSelectedMantenimiento(mantenimiento);
    setUploadOpen(true);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];

      if (file.type !== 'application/pdf') {
        alert('Por favor selecciona un archivo PDF');
        return;
      }

      if (file.size > 5 * 1024 * 1024) {
        alert('El archivo no debe superar los 5MB');
        return;
      }

      setSelectedFile(file);
    }
  };

  const handleSubmitPDF = async () => {
    if (!selectedMantenimiento || !selectedFile) {
      alert('Por favor selecciona un archivo');
      return;
    }

    try {
      setUploading(true);

      await mantenimientoService.uploadPdf(
        selectedMantenimiento.id,
        selectedFile,
      );

      const updatedData = filteredData.map(item =>
        item.id === selectedMantenimiento.id
          ? { ...item, pdfUrl: 'uploaded', realizado: true }
          : item,
      );
      setFilteredData(updatedData);

      setUploadOpen(false);
      setSelectedFile(null);
      alert('PDF subido exitosamente');

      await refetch();
    } catch (error) {
      console.error('Error subiendo PDF:', error);
      alert('Error al subir el PDF');
    } finally {
      setUploading(false);
    }
  };

  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentItems = filteredData.slice(startIndex, endIndex);

  const loading = loadingMantenimientos || loadingSucursales;

  if (loading) {
    return (
      <div className='min-h-screen bg-gray-50 flex items-center justify-center'>
        <div className='text-center'>
          <div className='animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto'></div>
          <p className='mt-4 text-gray-600'>Cargando mantenimientos...</p>
        </div>
      </div>
    );
  }

  return (
    <div className='min-h-screen bg-gray-50 p-6'>
      <div className='max-w-7xl mx-auto'>
        <div className='bg-white rounded-lg shadow-sm p-6 mb-6'>
          <div className='flex justify-between items-center'>
            <div>
              <h1 className='text-3xl font-bold text-gray-900 mb-2'>
                Mantenimiento de Laptops
              </h1>
              <p className='text-gray-600'>
                Control de mantenimientos preventivos por semestre
              </p>
            </div>
            <Button
              onClick={() => navigateTo('inventario')}
              variant='outline'
              className='text-gray-700'
            >
              <Home className='w-4 h-4 mr-2' />
              Volver a Inventario
            </Button>
          </div>
        </div>

        <div className='bg-white rounded-lg shadow-sm p-6 mb-6'>
          <h2 className='text-xl font-semibold text-gray-900 mb-4'>Filtros</h2>

          <form onSubmit={handleSubmitFiltros(onSearch)}>
            <div className='grid grid-cols-1 md:grid-cols-4 gap-4 mb-4'>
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
                  Estado
                </label>
                <Select
                  value={estado}
                  onValueChange={value => setValue('estado', value)}
                >
                  <SelectTrigger className='w-full'>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value='todos'>Todos</SelectItem>
                    <SelectItem value='realizado'>Realizado</SelectItem>
                    <SelectItem value='pendiente'>Pendiente</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className='block text-sm font-medium text-gray-700 mb-2'>
                  Semestre
                </label>
                <Select
                  value={semestre}
                  onValueChange={value => setValue('semestre', value)}
                >
                  <SelectTrigger className='w-full'>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value='todos'>Todos</SelectItem>
                    {semestresDisponibles.map(s => (
                      <SelectItem key={s} value={s}>
                        {s}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className='flex items-end'>
                <Button
                  type='submit'
                  className='w-full bg-blue-600 hover:bg-blue-700 text-white'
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
                <tr className='bg-blue-600'>
                  <th className='px-6 py-3 text-left text-xs font-bold text-white uppercase tracking-wider'>
                    SUCURSAL
                  </th>
                  <th className='px-6 py-3 text-left text-xs font-bold text-white uppercase tracking-wider'>
                    NÚMERO DE SERIE
                  </th>
                  <th className='px-6 py-3 text-left text-xs font-bold text-white uppercase tracking-wider'>
                    MARCA/MODELO
                  </th>
                  <th className='px-6 py-3 text-left text-xs font-bold text-white uppercase tracking-wider'>
                    SEMESTRE
                  </th>
                  <th className='px-6 py-3 text-center text-xs font-bold text-white uppercase tracking-wider'>
                    REALIZADO
                  </th>
                  <th className='px-6 py-3 text-left text-xs font-bold text-white uppercase tracking-wider'>
                    MOTIVO
                  </th>
                  <th className='px-6 py-3 text-center text-xs font-bold text-white uppercase tracking-wider'>
                    PDF
                  </th>
                </tr>
              </thead>
              <tbody className='bg-white divide-y divide-gray-200'>
                {currentItems.map(registro => (
                  <tr
                    key={registro.id}
                    className='hover:bg-gray-50 transition-colors'
                  >
                    <td className='px-6 py-4 whitespace-nowrap text-sm text-gray-700'>
                      {registro.equipo.sucursal.nombre}
                    </td>
                    <td className='px-6 py-4 whitespace-nowrap text-sm font-mono text-gray-700'>
                      {registro.equipo.numeroSerie}
                    </td>
                    <td className='px-6 py-4 whitespace-nowrap text-sm text-gray-700'>
                      {registro.equipo.marca} {registro.equipo.modelo}
                    </td>
                    <td className='px-6 py-4 whitespace-nowrap text-sm text-gray-700'>
                      <Badge className='bg-blue-100 text-blue-700'>
                        {registro.semestre}
                      </Badge>
                    </td>
                    <td className='px-6 py-4 whitespace-nowrap text-center'>
                      <Checkbox
                        checked={registro.realizado}
                        onCheckedChange={checked =>
                          handleCheckboxChange(registro.id, checked as boolean)
                        }
                        className='mx-auto'
                      />
                    </td>
                    <td className='px-6 py-4 text-sm text-gray-700 max-w-xs'>
                      {registro.realizado ? (
                        <Badge className='bg-green-100 text-green-700'>
                          Completado
                        </Badge>
                      ) : (
                        <div className='flex items-center gap-2'>
                          <p className='text-sm text-gray-600 truncate'>
                            {registro.motivo || 'Sin especificar'}
                          </p>
                          <Button
                            variant='ghost'
                            size='sm'
                            onClick={() => {
                              setSelectedMantenimiento(registro);
                              setMotivoOpen(true);
                            }}
                            className='text-blue-600 hover:text-blue-700'
                          >
                            Editar
                          </Button>
                        </div>
                      )}
                    </td>
                    <td className='px-6 py-4 whitespace-nowrap text-center'>
                      {registro.realizado ? (
                        registro.pdfUrl ? (
                          <Button
                            variant='ghost'
                            size='sm'
                            className='text-green-600 hover:text-green-700 hover:bg-green-50'
                            onClick={() =>
                              window.open(
                                `http://localhost:3001${registro.pdfUrl}`,
                                '_blank',
                              )
                            }
                          >
                            Ver PDF
                          </Button>
                        ) : (
                          <Button
                            variant='ghost'
                            size='sm'
                            className='text-blue-600 hover:text-blue-700 hover:bg-blue-50'
                            onClick={() => handleUploadPDF(registro)}
                          >
                            <Upload className='w-4 h-4 mr-1' />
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
              {Math.min(endIndex, filteredData.length)} de {filteredData.length}{' '}
              registros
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
                      ? 'bg-blue-600 hover:bg-blue-700 text-white'
                      : ''
                  }
                >
                  {i + 1}
                </Button>
              ))}
              <Button
                variant='outline'
                size='sm'
                onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}
              >
                Siguiente
              </Button>
            </div>
          </div>
        </div>

        {/* CARDS */}
        <Dialog
          open={motivoOpen}
          onOpenChange={open => {
            setMotivoOpen(open);
            if (!open) resetMotivo();
          }}
        >
          <DialogContent className='max-w-md'>
            <DialogHeader>
              <DialogTitle className='text-2xl font-bold'>
                Motivo de No Realización
              </DialogTitle>
              <DialogDescription>
                {selectedMantenimiento?.equipo.marca}{' '}
                {selectedMantenimiento?.equipo.modelo} -{' '}
                {selectedMantenimiento?.equipo.numeroSerie} (
                {selectedMantenimiento?.semestre})
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSubmitMotivo(onMotivoSubmit)}>
              <div className='mt-4'>
                <Textarea
                  {...registerMotivo('motivo')}
                  placeholder='Ingrese el motivo por el cual no se ha realizado el mantenimiento... (mínimo 10 caracteres)'
                  defaultValue={selectedMantenimiento?.motivo || ''}
                  className='min-h-32'
                />
                {errorsMotivo.motivo && (
                  <p className='text-sm text-red-500 mt-2'>
                    {errorsMotivo.motivo.message}
                  </p>
                )}
                <div className='flex gap-2 mt-4'>
                  <Button
                    type='submit'
                    className='flex-1 bg-blue-600 hover:bg-blue-700'
                  >
                    Guardar
                  </Button>
                  <Button
                    type='button'
                    onClick={() => {
                      setMotivoOpen(false);
                      resetMotivo();
                    }}
                    variant='outline'
                    className='flex-1'
                  >
                    Cancelar
                  </Button>
                </div>
              </div>
            </form>
          </DialogContent>
        </Dialog>

        <Dialog open={uploadOpen} onOpenChange={setUploadOpen}>
          <DialogContent className='max-w-md'>
            <DialogHeader>
              <DialogTitle className='text-2xl font-bold'>
                Subir PDF de Mantenimiento
              </DialogTitle>
              <DialogDescription>
                {selectedMantenimiento?.equipo.marca}{' '}
                {selectedMantenimiento?.equipo.modelo} -{' '}
                {selectedMantenimiento?.equipo.numeroSerie} (
                {selectedMantenimiento?.semestre})
              </DialogDescription>
            </DialogHeader>
            <div className='mt-4'>
              <div className='border-2 border-dashed border-gray-300 rounded-lg p-8 text-center'>
                <Upload className='w-12 h-12 mx-auto text-gray-400 mb-4' />
                <p className='text-sm text-gray-600 mb-4'>
                  {selectedFile
                    ? `Archivo seleccionado: ${selectedFile.name}`
                    : 'Selecciona un archivo PDF (máx. 5MB)'}
                </p>
                <input
                  type='file'
                  accept='.pdf'
                  className='hidden'
                  id='pdf-upload'
                  onChange={handleFileChange}
                />
                <label htmlFor='pdf-upload'>
                  <Button asChild variant='outline'>
                    <span>Seleccionar archivo</span>
                  </Button>
                </label>
              </div>
              <div className='flex gap-2 mt-4'>
                <Button
                  onClick={handleSubmitPDF}
                  disabled={!selectedFile || uploading}
                  className='flex-1 bg-blue-600 hover:bg-blue-700'
                >
                  {uploading ? 'Subiendo...' : 'Subir'}
                </Button>
                <Button
                  onClick={() => {
                    setUploadOpen(false);
                    setSelectedFile(null);
                  }}
                  variant='outline'
                  className='flex-1'
                >
                  Cancelar
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}
