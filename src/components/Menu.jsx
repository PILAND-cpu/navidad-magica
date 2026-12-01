import { NavLink } from 'react-router-dom'

const enlaces = [
  { to: '/', texto: 'Inicio' },
  { to: '/carrusel', texto: 'Carrusel' },
  { to: '/galeria', texto: 'Galería' },
  { to: '/deseos', texto: 'Lista de deseos' },
  { to: '/recetas', texto: 'Cena navideña' },
]

export default function Menu() {
  return (
    <nav className="menu">
      {enlaces.map((e) => (
        <NavLink
          key={e.to}
          to={e.to}
          end
          className={({ isActive }) => 'menu-link' + (isActive ? ' activo' : '')}
        >
          {e.texto}
        </NavLink>
      ))}
    </nav>
  )
}