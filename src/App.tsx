import { NavigationProvider, useNavigation } from './context/NavigationContext';
import InventarioEquipos from './componentsCreated/InventarioEquipos';
import MantenimientoLaptops from './componentsCreated/MantenimientoLaptops';
import './App.css';

function AppContent() {
  const { currentPage } = useNavigation();
  return currentPage === 'inventario' ? (
    <InventarioEquipos />
  ) : (
    <MantenimientoLaptops />
  );
}

function App() {
  return (
    <NavigationProvider>
      <AppContent />
    </NavigationProvider>
  );
}

export default App;
