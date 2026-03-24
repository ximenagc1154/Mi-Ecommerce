function OrderFilter({ setOrden }) {
  return (
    <select
      onChange={(e) => setOrden(e.target.value)}
      className="ordenar"
    >
      <option value="relevante">Más relevantes</option>
      <option value="precio-asc">Precio: menor a mayor</option>
      <option value="precio-desc">Precio: mayor a menor</option>
    </select>
  )
}

export default OrderFilter