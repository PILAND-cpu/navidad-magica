import { useState } from 'react'

export default function ListaDeseos() {
  const [deseo, setDeseo] = useState('')
  const [deseos, setDeseos] = useState([])

  const agregar = (e) => {
    e.preventDefault()
    const limpio = deseo.trim()
    if (!limpio) return
    setDeseos([...deseos, { id: Date.now(), texto: limpio, listo: false }])
    setDeseo('')
  }

  const alternar = (id) =>
    setDeseos(deseos.map((d) => (d.id === id ? { ...d, listo: !d.listo } : d)))

  const borrar = (id) => setDeseos(deseos.filter((d) => d.id !== id))

  const cumplidos = deseos.filter((d) => d.listo).length

  return (
    <div className="deseos">
      <form onSubmit={agregar} className="d-flex gap-2 mb-3">
        <input
          className="form-control"
          placeholder="Escribe un regalo que quieres..."
          value={deseo}
          onChange={(e) => setDeseo(e.target.value)}
        />
        <button className="btn btn-danger" type="submit">Agregar</button>
      </form>

      <p className="text-muted">
        🎁 {deseos.length} deseos · ✅ {cumplidos} cumplidos
      </p>

      <ul className="list-group">
        {deseos.length === 0 && (
          <li className="list-group-item">Tu lista está vacía. ¡Agrega un deseo!</li>
        )}
        {deseos.map((d) => (
          <li
            key={d.id}
            className="list-group-item d-flex justify-content-between align-items-center"
          >
            <span
              onClick={() => alternar(d.id)}
              style={{
                cursor: 'pointer',
                textDecoration: d.listo ? 'line-through' : 'none',
              }}
            >
              {d.listo ? '✅' : '🎁'} {d.texto}
            </span>
            <button className="btn btn-sm btn-outline-secondary" onClick={() => borrar(d.id)}>
              ✕
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}