import Card from '../components/Card.jsx'

export default function Recetas() {
  return (
    <section>
      <h2>Ideas para la cena navideña 🍽️</h2>
      <p>Algunos platos clásicos para compartir en la mesa de Nochebuena.</p>
      <div className="fila-cards">
        <Card titulo="Lechon" texto="Cerdo horneado lentamente, con la piel dorada y crocante y la carne jugosa." imagen="/img/lechon.jpg" boton="🍖 Plato fuerte" />
        <Card titulo="Panetón" texto="El postre infaltable, ideal con chocolatada caliente." imagen="/img/paneton.avif" boton="🍞 Postre" />
        <Card titulo="Picana" texto="Caldo espeso con varias carnes, papas y choclo, el plato estrella de la Navidad boliviana." imagen="/img/picana.jpg" boton="🍲 Tradición" />
      </div>
    </section>
  )
}
