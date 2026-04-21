export type FiltrosState = {
    busqueda: string
    modalidad: string
    nivel: string
}

type Props = {
    filtros: FiltrosState
    setFiltros: (filtros: FiltrosState) => void
    onLimpiar: () => void
}

function Filtros({ filtros, setFiltros, onLimpiar }: Props) {
    const { busqueda, modalidad, nivel } = filtros;

    function handleChange(name: keyof FiltrosState, value: string) {
        setFiltros({ ...filtros, [name]: value })
    }

    return (
        <div className="bg-gray-900 border border-gray-800 rounded-2xl shadow-lg shadow-black/20 p-8 mb-8">
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-white">Filtros de Búsqueda</h2>
                <button
                    onClick={onLimpiar}
                    className="text-sm bg-gray-800 hover:bg-gray-700 text-gray-300 font-semibold px-4 py-2 rounded-lg transition-colors cursor-pointer"
                >
                    Limpiar filtros
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

                <div className="flex flex-col gap-2">
                    <label className="text-sm font-semibold text-indigo-300 tracking-wide">Buscar por nombre</label>
                    <input
                        type="text" value={busqueda} onChange={e => handleChange('busqueda', e.target.value)}
                        placeholder="Ej: Juan..."
                        className="bg-gray-800 border border-gray-700 text-gray-200 rounded-lg px-4 py-2.5 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
                    />
                </div>

                <div className="flex flex-col gap-2">
                    <label className="text-sm font-semibold text-indigo-300 tracking-wide">Modalidad</label>
                    <select
                        value={modalidad} onChange={e => handleChange('modalidad', e.target.value)}
                        className="bg-gray-800 border border-gray-700 text-gray-200 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition appearance-none cursor-pointer"
                    >
                        <option value="">Todas</option>
                        <option>Presencial</option>
                        <option>Virtual</option>
                        <option>Híbrido</option>
                    </select>
                </div>

                <div className="flex flex-col gap-2">
                    <label className="text-sm font-semibold text-indigo-300 tracking-wide">Nivel</label>
                    <select
                        value={nivel} onChange={e => handleChange('nivel', e.target.value)}
                        className="bg-gray-800 border border-gray-700 text-gray-200 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition appearance-none cursor-pointer"
                    >
                        <option value="">Todos</option>
                        <option>Principiante</option>
                        <option>Intermedio</option>
                        <option>Avanzado</option>
                    </select>
                </div>

            </div>
        </div>
    )
}

export default Filtros
