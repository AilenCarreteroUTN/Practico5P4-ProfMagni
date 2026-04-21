import { Participante } from '../models/Participante'

type Props = {
    participante: Participante
}

function getNivelColor(nivel: string) {
    if (nivel === 'Principiante') return 'bg-emerald-900/50 text-emerald-300 border border-emerald-700/50'
    if (nivel === 'Intermedio') return 'bg-amber-900/50 text-amber-300 border border-amber-700/50'
    return 'bg-rose-900/50 text-rose-300 border border-rose-700/50'
}

import { useParticipantes } from '../context/ParticipantesContext'

function ParticipanteCard({ participante }: Props) {
    const { eliminar, seleccionarParaEditar } = useParticipantes();
    const p = participante;
    return (
        <div className="bg-gray-900 border border-gray-800 shadow-lg shadow-black/20 rounded-2xl p-5 hover:border-indigo-700/50 hover:shadow-indigo-900/10 transition-all duration-200 flex flex-col gap-3">
            <div>
                <h3 className="text-lg font-bold text-white">{p.nombre}</h3>
                <p className="text-sm text-gray-400">{p.email}</p>
            </div>

            <div className="flex items-center justify-between text-sm text-gray-400 font-bold">
                <span>{p.pais}</span>
                <span>{p.edad} años</span>
            </div>

            <div className="flex items-center gap-2 text-sm text-gray-400">
                <span>{p.modalidad}</span>
            </div>

            <div>
                <span className={`text-xs font-semibold px-3 py-1 rounded-full ${getNivelColor(p.nivel)}`}>
                    {p.nivel}
                </span>
            </div>

            <div className="flex flex-wrap gap-1.5">
                {p.tecnologias.map(tec => (
                    <span key={tec} className="bg-indigo-900/40 text-indigo-300 border border-indigo-700/40 text-xs px-2.5 py-1 rounded-full">
                        {tec}
                    </span>
                ))}
            </div>

            <div className="mt-auto flex gap-2 pt-2">
                <button
                    onClick={() => seleccionarParaEditar(p)}
                    className="text-sm bg-blue-600 hover:bg-blue-500 text-white px-3 py-1.5 rounded shadow-sm shadow-blue-900/20 transition cursor-pointer"
                >
                    Editar
                </button>
                <button
                    onClick={() => eliminar(p.id)}
                    className="text-sm bg-red-600 hover:bg-red-500 text-white px-3 py-1.5 rounded shadow-sm shadow-red-900/20 transition cursor-pointer"
                >
                    Eliminar
                </button>
            </div>
        </div>
    )
}

export default ParticipanteCard
