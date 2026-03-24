function CategoryFilter({ categorias, categoriaSeleccionada, setCategoriaSeleccionada }) {
  return (
    <div className="contenedor-categorias">

      <button
        className={categoriaSeleccionada === "todas" ? "activo" : ""}
        onClick={() => setCategoriaSeleccionada("todas")}
      >
        Todas
      </button>

      {categorias.map((cat, index) => (
        <button
          key={index}
          className={categoriaSeleccionada === cat ? "activo" : ""}
          onClick={() => setCategoriaSeleccionada(cat)}
        >
          {cat}
        </button>
      ))}
      
    </div>
  )
}

export default CategoryFilter