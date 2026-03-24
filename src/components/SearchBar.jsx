function SearchBar({ setBusqueda }) {
  return (
    <input
      type="text"
      placeholder="Buscar producto..."
      onChange={(e) => setBusqueda(e.target.value)}
      className="buscador"
    />
  )
}

export default SearchBar