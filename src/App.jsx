import { Routes, Route } from 'react-router-dom'
import Titulos from './components/Titulos.jsx'
import Menu from './components/Menu.jsx'
import RedesSociales from './components/RedesSociales.jsx'
import Footer from './components/Footer.jsx'
import Inicio from './pages/Inicio.jsx'
import Carrusel from './pages/Carrusel.jsx'
import Galeria from './pages/Galeria.jsx'
import Deseos from './pages/Deseos.jsx'
import Recetas from './pages/Recetas.jsx'

export default function App() {
  return (
    <div className="layout">
      <Titulos />
      <Menu />
      <div className="cuerpo">
        <main className="contenido">
          <Routes>
            <Route path="/" element={<Inicio />} />
            <Route path="/carrusel" element={<Carrusel />} />
            <Route path="/galeria" element={<Galeria />} />
            <Route path="/deseos" element={<Deseos />} />
            <Route path="/recetas" element={<Recetas />} />
          </Routes>
        </main>
        <RedesSociales />
      </div>
      <Footer />
    </div>
  )
}
