function TarjetaProducto({ producto }) {

  const precioConDescuento =
    producto.price - (producto.price * producto.discountPercentage / 100)

  return (
    <div className="tarjeta-producto">

      <img
        src={producto.thumbnail}
        alt={producto.title}
        className="imagen-producto"
      />

      <h3 className="nombre-producto">{producto.title}</h3>

      <div className="contenedor-precios">
        <span className="precio-original">
          ${producto.price}
        </span>

        <span className="precio-descuento">
          ${precioConDescuento.toFixed(2)}
        </span>
      </div>

      <p className="porcentaje-descuento">
        {producto.discountPercentage.toFixed(2)}% OFF
      </p>

      <p className="rating">
        ⭐ {producto.rating}
      </p>

    </div>
  )
}

export default TarjetaProducto