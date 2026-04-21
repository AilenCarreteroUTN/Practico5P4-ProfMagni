import { useState } from 'react'
import Formulario from './components/Formulario'
import Filtros, { type FiltrosState } from './components/Filtros'
import ParticipanteCard from './components/ParticipanteCard'
import { useParticipantes } from './context/ParticipantesContext'

function Home() {
  const { participantes, resetear } = useParticipantes()

  const [filtros, setFiltros] = useState<FiltrosState>({
      busqueda: '',
      modalidad: '',
      nivel: ''
  })

  function handleLimpiarFiltros() {
    setFiltros({
        busqueda: '',
        modalidad: '',
        nivel: ''
    })
  }

  const participantesFiltrados = participantes.filter(p => {
    const cumpleBusqueda = p.nombre.toLowerCase().includes(filtros.busqueda.toLowerCase())
    const cumpleModalidad = filtros.modalidad === '' || p.modalidad === filtros.modalidad
    const cumpleNivel = filtros.nivel === '' || p.nivel === filtros.nivel

    return cumpleBusqueda && cumpleModalidad && cumpleNivel
  })

  return (
    <div className="min-h-screen bg-gray-950 py-12 px-4">
      <div className="max-w-5xl mx-auto">

        <div className="text-center mb-10 flex flex-col items-center">
          <h1 className="text-4xl font-bold text-white tracking-tight mb-4">
            REGISTRO PARA EL ARGENTUM TECH 2026
          </h1>

          <div className="flex gap-4 items-center">
              <button
                onClick={resetear}
                className="text-sm bg-red-900/50 hover:bg-red-800/50 text-red-300 font-semibold px-4 py-2 rounded-lg transition-colors cursor-pointer border border-red-700/50 shadow-md shadow-red-900/20"
              >
                  Resetear datos
              </button>
          </div>
        </div>

        <Formulario />

        <Filtros filtros={filtros} setFiltros={setFiltros} onLimpiar={handleLimpiarFiltros} />

        <div>
            <div className="flex flex-col md:flex-row md:items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-white">
                    Participantes
                </h2>
                <span className="text-gray-400 font-medium">
                    Mostrando {participantesFiltrados.length} de {participantes.length} participantes
                </span>
            </div>

            {participantesFiltrados.length === 0 ? (
                <p className="text-gray-500 text-center py-8 text-lg font-medium bg-gray-900 border border-gray-800 rounded-2xl shadow-lg">
                    No hay participantes
                </p>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                    {participantesFiltrados.map(p => (
                        <ParticipanteCard key={p.id} participante={p} />
                    ))}
                </div>
            )}
        </div>

      </div>
    </div>
  )
}

export default Home