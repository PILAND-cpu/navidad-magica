import { useEffect, useRef } from 'react'
import { Carousel } from 'bootstrap'

const slides = [
  { img: '/img/arbol.webp', titulo: 'El arbol', texto: 'El centro de toda casa navideña.' },
  { img: '/img/munieco.jpg', titulo: 'Muñeco de nieve', texto: 'El invitado mas frio y simpatico.' },
  { img: '/img/campana.webp', titulo: 'Campanas', texto: 'Su sonido anuncia que llego la Navidad.' },
]

export default function Carrusel() {
  const ref = useRef(null)

  useEffect(() => {
    const instancia = new Carousel(ref.current, { interval: 3000, ride: 'carousel' })
    return () => instancia.dispose()
  }, [])

  return (
    <section>
      <h2>Carrusel navideño</h2>
      <div id="carruselNavidad" ref={ref} className="carousel slide">
        <div className="carousel-indicators">
          {slides.map((_, i) => (
            <button
              key={i}
              type="button"
              data-bs-target="#carruselNavidad"
              data-bs-slide-to={i}
              className={i === 0 ? 'active' : ''}
              aria-label={`Slide ${i + 1}`}
            />
          ))}
        </div>
        <div className="carousel-inner rounded">
          {slides.map((s, i) => (
            <div key={s.img} className={'carousel-item' + (i === 0 ? ' active' : '')}>
              <img src={s.img} className="d-block w-100" alt={s.titulo} />
              <div className="carousel-caption d-none d-md-block bg-dark bg-opacity-50 rounded">
                <h5>{s.titulo}</h5>
                <p>{s.texto}</p>
              </div>
            </div>
          ))}
        </div>
        <button className="carousel-control-prev" type="button" data-bs-target="#carruselNavidad" data-bs-slide="prev">
          <span className="carousel-control-prev-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Anterior</span>
        </button>
        <button className="carousel-control-next" type="button" data-bs-target="#carruselNavidad" data-bs-slide="next">
          <span className="carousel-control-next-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Siguiente</span>
        </button>
      </div>
    </section>
  )
}
