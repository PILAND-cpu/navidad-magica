import Card from '../components/Card.jsx'

export default function Inicio() {
  return (
    <section>
      <h2>¡Bienvenido a la Navidad! 🎅</h2>
      <p>
        Este sitio celebra la época más especial del año. Recorre el menú para ver
        el carrusel, la galería, armar tu lista de deseos y descubrir ideas para la
        cena navideña.
      </p>
      <div className="fila-cards">
        <Card
          titulo="Espíritu navideño"
          texto="Tiempo de compartir en familia, de gratitud y de buenos deseos."
          imagen="/img/munieco.jpg"
          boton="🎄 Feliz Navidad"
        />
        <Card
          titulo="Regalos y sorpresas"
          texto="Lo más lindo de dar es ver la sonrisa de quien lo recibe."
          imagen="/img/regalo.jpg"
          boton="🎁 Felices fiestas"
        />
      </div>
    </section>
  )
}