import { Routes, Route} from 'react-router-dom';
import './App.css';
import Inicio from './pages/Inicio';
import QuienesSomos from './pages/QuienesSomos';
import Experiencias from './pages/Experiencias';
import Marcas from './pages/Marcas';
import Servicios from './pages/Servicios';
import Contactanos from './pages/Contactanos';
import SobreNosotros from './pages/SobreNosotros';

function App() {
  return (
    <Routes>
    <Route path="/" element={<Inicio />} />
    <Route path="/SobreNosotros" element={<SobreNosotros />} />
    <Route path="/Experiencias" element={<Experiencias />} />
    <Route path="/Marcas" element={<Marcas />} />
    <Route path="/Servicios" element={<Servicios />} />
    <Route path="/Contactanos" element={<Contactanos />} />
   </Routes>
  );
 
  
}

export default App;
