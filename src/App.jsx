import { useEffect, useState } from "react"
import TarjetaProducto from "./components/ProductCard"
import SearchBar from "./components/SearchBar"
import CategoryFilter from "./components/CategoryFilter"
import OrderFilter from "./components/OrderFilter"

function App() {
  const [productos, setProductos] = useState([])
  const [productosFiltrados, setProductosFiltrados] = useState([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState(null)

  const [categorias, setCategorias] = useState([])
  const [categoriaSeleccionada, setCategoriaSeleccionada] = useState("todas")

  const [soloConDescuento, setSoloConDescuento] = useState(false)
  const [busqueda, setBusqueda] = useState("")
  const [orden, setOrden] = useState("relevante")

  useEffect(() => {
    fetch("https://dummyjson.com/products")
      .then(res => res.json())
      .then(data => {
        setTimeout(() => {
          setProductos(data.products)
          setProductosFiltrados(data.products)
          setCargando(false)
        }, 2000)
      })
      .catch(() => {
        setError("Hubo un error cargando los productos")
        setCargando(false)
      })
  }, [])

  useEffect(() => {
    const categoriasUnicas = [
      ...new Set(productos.map(p => p.category))
    ]
    setCategorias(categoriasUnicas)
  }, [productos])

  useEffect(() => {
    let resultado = productos

    if (categoriaSeleccionada !== "todas") {
      resultado = resultado.filter(
        p => p.category === categoriaSeleccionada
      )
    }

    if (soloConDescuento) {
      resultado = resultado.filter(
        p => p.discountPercentage > 3
      )
    }

    if (busqueda !== "") {
      resultado = resultado.filter(p =>
        p.title.toLowerCase().includes(busqueda.toLowerCase())
      )
    }

    if (orden === "precio-asc") {
      resultado = [...resultado].sort((a, b) => a.price - b.price)
    }

    if (orden === "precio-desc") {
      resultado = [...resultado].sort((a, b) => b.price - a.price)
    }

    if (orden === "relevante") {
      resultado = [...resultado].sort((a, b) => b.rating - a.rating)
    }

    setProductosFiltrados(resultado)
  }, [productos, categoriaSeleccionada, soloConDescuento, busqueda, orden])

  if (cargando) {
    return (
      <div className="pantalla-carga">
        <div className="spinner"></div>
        <p>Cargando productos...</p>
      </div>
    )
  }

  if (error) return <p>{error}</p>

  return (
    <div className="contenedor-app">
      <header className="header">
        <h2 className="logo">NOVA SHOP</h2>
      </header>

      <SearchBar setBusqueda={setBusqueda} />
      <OrderFilter setOrden={setOrden} />

      <div className="contenido">
        <aside className="sidebar">
          <h3>Filtros</h3>

          <div className="bloque">
            <h4>Categorías</h4>
            <CategoryFilter
              categorias={categorias}
              categoriaSeleccionada={categoriaSeleccionada}
              setCategoriaSeleccionada={setCategoriaSeleccionada}
            />
          </div>

          <div className="bloque">
            <label>
              <input
                type="checkbox"
                onChange={(e) => setSoloConDescuento(e.target.checked)}
              />
              Solo con descuento
            </label>
          </div>
        </aside>

        <main className="productos">
          <h2>TODAS LAS COLECCIONES</h2>

          <div className="contenedor-productos">
            {productosFiltrados.map(producto => (
              <TarjetaProducto key={producto.id} producto={producto} />
            ))}
          </div>
        </main>
      </div>
    </div>
  )
}

export default App