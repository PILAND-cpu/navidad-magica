const fotos = [
  { src: '/img/arbol.webp', alt: 'Árbol de Navidad' },
  { src: '/img/regalo.jpg', alt: 'Regalo' },
  { src: '/img/munieco.jpg', alt: 'Muñeco de nieve' },
  { src: '/img/campana.webp', alt: 'Campana' },
  { src: '/img/dulces.webp', alt: 'Bastón de caramelo' },
  { src: '/img/belen.webp', alt: 'Estrella de Belen' },
]

export default function Galeria() {
  return (
    <section>
      <h2>Galería navideña</h2>
      <div className="grilla">
        {fotos.map((f) => (
          <figure key={f.src} className="grilla-item">
            <img src={f.src} alt={f.alt} />
            <figcaption>{f.alt}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}