
import { useState, useEffect } from 'react'
import './App.css'

function App() {

  // Variables que almacenan los datos ingresados
  const [servicio, setServicio] = useState('')
  const [horas, setHoras] = useState('')
  const [tarifa, setTarifa] = useState('')
  const [materiales, setMateriales] = useState('')

  // Variable que almacena el resultado del calculo
  const [resultado, setResultado] = useState(null)

  // Recuperar el historial guardado en el navegador
  const [historial, setHistorial] = useState(() => {
    const datos = localStorage.getItem('historial')
    return datos ? JSON.parse(datos) : []
  })

  // Guardar automaticamente cuando cambie el historial
  useEffect(() => {
    localStorage.setItem('historial', JSON.stringify(historial))
  }, [historial])

  // Función para calcular y guardar el servicio
  const calcularCosto = (e) => {
    e.preventDefault()

    // Validar que las horas sean mayores que cero
    if (Number(horas) <= 0) {
      alert('Las horas deben ser mayores que cero.')
      return
    }

    // Validar que los costos no sean negativos
    if (Number(tarifa) < 0 || Number(materiales) < 0) {
      alert('Los costos no pueden ser negativos.')
      return
    }

    // Calcular el costo de las horas trabajadas
    const costoHoras = Number(horas) * Number(tarifa)

    // Obtener el costo de los materiales
    const costoMateriales = Number(materiales)

    // Calcular el costo total
    const total = costoHoras + costoMateriales

    // Mostrar el resultado
    setResultado(total)

    // Crear un registro del clculo
    const nuevoRegistro = {
      id: Date.now(),
      servicio: servicio,
      horas: Number(horas),
      tarifa: Number(tarifa),
      materiales: costoMateriales,
      total: total
    }

    // Agregar el registro al historial
    setHistorial((anterior) => [nuevoRegistro, ...anterior])
  }

  // Función para eliminar un registro del historial
  const eliminarRegistro = (id) => {

    // Filtrar el historial y conservar los demás registros
    const nuevoHistorial = historial.filter(
      (registro) => registro.id !== id
    )

    // Actualizar el historial
    setHistorial(nuevoHistorial)
  }

  return (
    <main className="contenedor">

      <h1>Calculadora de Servicios Tecnológicos</h1>

      <p>
        Calcula el costo estimado de un servicio tecnológico.
      </p>

      {/* Formulario para ingresar los datos */}
      <form onSubmit={calcularCosto}>

        <label>Nombre del servicio</label>
        <input
          type="text"
          placeholder=""
          value={servicio}
          onChange={(e) => setServicio(e.target.value)}
          required
        />

        <label>Horas de trabajo</label>
        <input
          type="number"
          min="0.01"
          step="any"
          placeholder=""
          value={horas}
          onChange={(e) => setHoras(e.target.value)}
          required
        />

        <label>Tarifa por hora ($)</label>
        <input
          type="number"
          min="0"
          step="any"
          placeholder=""
          value={tarifa}
          onChange={(e) => setTarifa(e.target.value)}
          required
        />

        <label>Costo de materiales ($)</label>
        <input
          type="number"
          min="0"
          step="any"
          placeholder=""
          value={materiales}
          onChange={(e) => setMateriales(e.target.value)}
          required
        />

        {/* Botón para ejecutar el cálculo */}
        <button type="submit">
          Calcular costo
        </button>

      </form>

      {/* Mostrar el resultado del cálculo */}
      {resultado !== null && (
        <section className="resultado">
          <h2>Resultado del cálculo</h2>
          <p>Servicio: {servicio}</p>
          <h3>Costo total: ${resultado.toFixed(2)}</h3>
        </section>
      )}

      {/* Mostrar el historial de cálculos */}
      <section className="historial">

        <h2>Historial de servicios</h2>

        {historial.length === 0 ? (
          <p>No existen cálculos registrados.</p>
        ) : (
          historial.map((registro) => (

            <div className="registro" key={registro.id}>

              <strong>{registro.servicio}</strong>

              <p>
                Horas trabajadas: {registro.horas}
              </p>

              <p>
                Tarifa por hora: ${registro.tarifa.toFixed(2)}
              </p>

              <p>
                Materiales: ${registro.materiales.toFixed(2)}
              </p>

              <h3>
                Total: ${registro.total.toFixed(2)}
              </h3>

              {/* Botón para eliminar el registro */}
              <button
                type="button"
                className="btn-eliminar"
                onClick={() => eliminarRegistro(registro.id)}
              >
                Eliminar registro
              </button>

            </div>

          ))
        )}

      </section>

    </main>
  )
}

export default App
