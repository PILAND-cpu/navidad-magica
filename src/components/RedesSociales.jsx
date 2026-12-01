const redes = [
  { nombre: 'Facebook', icono: '📘', url: 'https://www.facebook.com' },
  { nombre: 'Instagram', icono: '📸', url: 'https://www.instagram.com' },
  { nombre: 'WhatsApp', icono: '💬', url: 'https://www.whatsapp.com' },
  { nombre: 'YouTube', icono: '▶️', url: 'https://www.youtube.com' },
  { nombre: 'GitHub', icono: '🐙', url: 'https://github.com/MAcondori-C' },
]

export default function RedesSociales() {
  return (
    <aside className="redes">
      <h5>Síguenos</h5>
      <ul>
        {redes.map((r) => (
          <li key={r.nombre}>
            <a href={r.url} target="_blank" rel="noreferrer">
              <span>{r.icono}</span> {r.nombre}
            </a>
          </li>
        ))}
      </ul>
    </aside>
  )
}