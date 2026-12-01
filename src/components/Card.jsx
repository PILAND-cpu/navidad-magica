export default function Card({ titulo, texto, imagen, boton }) {
  return (
    <div className="tarjeta">
      {imagen && <img src={imagen} alt={titulo} className="tarjeta-img" />}
      <div className="tarjeta-cuerpo">
        <h3>{titulo}</h3>
        <p>{texto}</p>
        {boton && <span className="tarjeta-boton">{boton}</span>}
      </div>
    </div>
  )
}