import { useState, useEffect } from 'react'
import { Participante } from '../models/Participante'

const TECNOLOGIAS = ['C', 'C#', 'C++', 'Dart', 'Go', 'HTML/CSS', 'React', 'Angular', 'Vue', 'Node','Java', 'JavaScript', 'Kotlin', 'MATLAB', 'PHP', 'Python', 'R', 'Ruby', 'Rust', 'SQL', 'Swift', 'TypeScript', 'Visual Basic', 'Assembly']

const PAISES = ['Afganistán', 'Albania', 'Alemania', 'Andorra', 'Angola', 'Antigua y Barbuda', 'Arabia Saudita', 'Argelia', 'Argentina', 'Armenia', 'Australia', 'Austria', 'Azerbaiyán', 'Bahamas', 'Bangladés', 'Baréin', 'Bélgica', 'Belice', 'Benín', 'Bielorrusia', 'Birmania', 'Bolivia', 'Bosnia y Herzegovina', 'Botsuana', 'Brasil', 'Brunéi', 'Bulgaria', 'Burkina Faso', 'Burundi', 'Bután', 'Cabo Verde', 'Camboya', 'Camerún', 'Canadá', 'Catar', 'Chad', 'Chile', 'China', 'Chipre', 'Ciudad del Vaticano', 'Colombia', 'Comoras', 'Corea del Norte', 'Corea del Sur', 'Costa de Marfil', 'Costa Rica', 'Croacia', 'Cuba', 'Dinamarca', 'Dominica', 'Ecuador', 'Egipto', 'El Salvador', 'Emiratos Árabes Unidos', 'Eritrea', 'Eslovaquia', 'Eslovenia', 'España', 'Estados Unidos', 'Estonia', 'Etiopía', 'Filipinas', 'Finlandia', 'Fiyi', 'Francia', 'Gabón', 'Gambia', 'Georgia', 'Ghana', 'Granada', 'Grecia', 'Guatemala', 'Guyana', 'Guinea', 'Guinea-Bisáu', 'Guinea Ecuatorial', 'Haití', 'Honduras', 'Hungría', 'India', 'Indonesia', 'Irak', 'Irán', 'Irlanda', 'Islandia', 'Islas Marshall', 'Islas Salomón', 'Israel', 'Italia', 'Jamaica', 'Japón', 'Jordania', 'Kazajistán', 'Kenia', 'Kirguistán', 'Kiribati', 'Kuwait', 'Laos', 'Lesoto', 'Letonia', 'Líbano', 'Liberia', 'Libia', 'Liechtenstein', 'Lituania', 'Luxemburgo', 'Macedonia del Norte', 'Madagascar', 'Malasia', 'Malaui', 'Maldivas', 'Malí', 'Malta', 'Marruecos', 'Mauricio', 'Mauritania', 'México', 'Micronesia', 'Moldavia', 'Mónaco', 'Mongolia', 'Montenegro', 'Mozambique', 'Namibia', 'Nauru', 'Nepal', 'Nicaragua', 'Níger', 'Nigeria', 'Noruega', 'Nueva Zelanda', 'Omán', 'Países Bajos', 'Pakistán', 'Palaos', 'Panamá', 'Papúa Nueva Guinea', 'Paraguay', 'Perú', 'Polonia', 'Portugal', 'Reino Unido', 'República Centroafricana', 'República Checa', 'República del Congo', 'República Democrática del Congo', 'República Dominicana', 'Ruanda', 'Rumania', 'Rusia', 'Samoa', 'San Cristóbal y Nieves', 'San Marino', 'San Vicente y las Granadinas', 'Santa Lucía', 'Santo Tomé y Príncipe', 'Senegal', 'Serbia', 'Seychelles', 'Sierra Leona', 'Singapur', 'Siria', 'Somalia', 'Sri Lanka', 'Suazilandia', 'Sudáfrica', 'Sudán', 'Sudán del Sur', 'Suecia', 'Suiza', 'Surinam', 'Tailandia', 'Tanzania', 'Tayikistán', 'Timor Oriental', 'Togo', 'Tonga', 'Trinidad y Tobago', 'Túnez', 'Turkmenistán', 'Turquía', 'Tuvalu', 'Ucrania', 'Uganda', 'Uruguay', 'Uzbekistán', 'Vanuatu', 'Venezuela', 'Vietnam', 'Yemen', 'Yibuti', 'Zambia', 'Zimbabue']



type Errores = {
    nombre?: string
    email?: string
    edad?: string
    aceptaTerminos?: string
}

function validarEmail(email: string): boolean {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

import { useParticipantes } from '../context/ParticipantesContext'

function Formulario() {
    const { agregar, editar, participanteAEditar } = useParticipantes()

    const [form, setForm] = useState({
        nombre: '',
        email: '',
        edad: 0,
        pais: 'Argentina',
        modalidad: 'Presencial',
        tecnologias: [] as string[],
        nivel: 'Principiante',
        aceptaTerminos: false
    })

    const [errores, setErrores] = useState<Errores>({})

    useEffect(() => {
        if (participanteAEditar) {
            setForm({
                nombre: participanteAEditar.nombre,
                email: participanteAEditar.email,
                edad: participanteAEditar.edad,
                pais: participanteAEditar.pais,
                modalidad: participanteAEditar.modalidad,
                tecnologias: participanteAEditar.tecnologias,
                nivel: participanteAEditar.nivel,
                aceptaTerminos: participanteAEditar.aceptaTerminos
            })
            setErrores({})
        } else {
            resetForm()
        }
    }, [participanteAEditar])

    function resetForm() {
        setForm({
            nombre: '',
            email: '',
            edad: 0,
            pais: 'Argentina',
            modalidad: 'Presencial',
            tecnologias: [],
            nivel: 'Principiante',
            aceptaTerminos: false
        })
        setErrores({})
    }

    function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
        const { name, value } = e.target
        const val = name === 'edad' ? Number(value) : value
        setForm({ ...form, [name]: val })
        // Limpiar el error del campo al escribir
        if (errores[name as keyof Errores]) {
            setErrores({ ...errores, [name]: undefined })
        }
    }

    function handleCheckboxTecnologia(tec: string) {
        if (form.tecnologias.includes(tec)) {
            setForm({ ...form, tecnologias: form.tecnologias.filter(t => t !== tec) })
        } else {
            setForm({ ...form, tecnologias: [...form.tecnologias, tec] })
        }
    }

    function validarFormulario(): Errores {
        const nuevosErrores: Errores = {}

        if (!form.nombre.trim()) {
            nuevosErrores.nombre = 'El nombre es obligatorio'
        }

        if (!form.email.trim()) {
            nuevosErrores.email = 'El email es obligatorio'
        } else if (!validarEmail(form.email)) {
            nuevosErrores.email = 'Ingresá un email válido (ej: usuario@correo.com)'
        }

        if (!form.edad || form.edad <= 0) {
            nuevosErrores.edad = 'La edad debe ser mayor a 0'
        }

        if (!form.aceptaTerminos) {
            nuevosErrores.aceptaTerminos = 'Debés aceptar los términos y condiciones'
        }

        return nuevosErrores
    }

    function handleSubmit() {
        const nuevosErrores = validarFormulario()

        if (Object.keys(nuevosErrores).length > 0) {
            setErrores(nuevosErrores)
            return
        }

        const nuevo = new Participante(
            form.nombre,
            form.email,
            form.edad,
            form.pais,
            form.modalidad,
            form.tecnologias,
            form.nivel,
            form.aceptaTerminos,
            participanteAEditar ? participanteAEditar.id : undefined
        )

        if (participanteAEditar) {
            editar(nuevo)
        } else {
            agregar(nuevo)
            resetForm()
        }
    }

    const inputBase = "bg-gray-800 border text-gray-200 rounded-lg px-4 py-2.5 placeholder-gray-500 focus:outline-none focus:ring-2 focus:border-transparent transition"
    const inputNormal = `${inputBase} border-gray-700 focus:ring-indigo-500`
    const inputError = `${inputBase} border-red-500 focus:ring-red-500`

    return (
        <div className="bg-gray-900 border border-gray-800 rounded-2xl shadow-lg shadow-black/20 p-8 mb-8">
            <h2 className="text-2xl font-bold mb-8 text-white">Formulario de Registro</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                {/* Nombre */}
                <div className="flex flex-col gap-2">
                    <label className="text-sm font-semibold text-indigo-300 tracking-wide">Nombre y apellido</label>
                    <input
                        name="nombre" type="text" value={form.nombre} onChange={handleChange}
                        placeholder="Nombre y apellido"
                        className={errores.nombre ? inputError : inputNormal}
                    />
                    {errores.nombre && <span className="text-red-400 text-xs mt-0.5">{errores.nombre}</span>}
                </div>

                {/* Email */}
                <div className="flex flex-col gap-2">
                    <label className="text-sm font-semibold text-indigo-300 tracking-wide">Email</label>
                    <input
                        name="email" type="email" value={form.email} onChange={handleChange}
                        placeholder="usuario@correo.com"
                        className={errores.email ? inputError : inputNormal}
                    />
                    {errores.email && <span className="text-red-400 text-xs mt-0.5">{errores.email}</span>}
                </div>

                {/* Edad */}
                <div className="flex flex-col gap-2">
                    <label className="text-sm font-semibold text-indigo-300 tracking-wide">Edad</label>
                    <input
                        name="edad" type="number" value={form.edad || ''} onChange={handleChange}
                        placeholder="25" min="1"
                        className={errores.edad ? inputError : inputNormal}
                    />
                    {errores.edad && <span className="text-red-400 text-xs mt-0.5">{errores.edad}</span>}
                </div>

                {/* País */}
                <div className="flex flex-col gap-2">
                    <label className="text-sm font-semibold text-indigo-300 tracking-wide">País</label>
                    <select
                        name="pais" value={form.pais} onChange={handleChange}
                        className={`${inputNormal} appearance-none cursor-pointer`}
                    >
                        {PAISES.map(p => <option key={p} value={p}>{p}</option>)}
                    </select>
                </div>

                {/* Modalidad */}
                <div className="flex flex-col gap-2 md:col-span-2">
                    <label className="text-sm font-semibold text-indigo-300 tracking-wide">Modalidad</label>
                    <div className="flex gap-8 mt-1">
                        {['Presencial', 'Virtual', 'Híbrido'].map(m => (
                        <label key={m} className="flex items-center gap-2 cursor-pointer group">
                            <input
                                type="radio" name="modalidad" value={m}
                                checked={form.modalidad === m} onChange={handleChange}
                                className="accent-indigo-500 w-4 h-4"
                            />
                            <span className="text-gray-300 group-hover:text-white transition">{m}</span>
                        </label>
                        ))}
                    </div>
                </div>

                {/* Tecnologías */}
                <div className="flex flex-col gap-2 md:col-span-2">
                    <label className="text-sm font-semibold text-indigo-300 tracking-wide">Tecnologías</label>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-1">
                        {TECNOLOGIAS.map(tec => (
                        <label key={tec} className="flex items-center gap-2 cursor-pointer group">
                            <input
                                type="checkbox"
                                checked={form.tecnologias.includes(tec)}
                                onChange={() => handleCheckboxTecnologia(tec)}
                                className="accent-indigo-500 w-4 h-4"
                            />
                            <span className="text-gray-300 group-hover:text-white transition">{tec}</span>
                        </label>
                        ))}
                    </div>

                </div>

                {/* Nivel */}
                <div className="flex flex-col gap-2">
                    <label className="text-sm font-semibold text-indigo-300 tracking-wide">Nivel</label>
                    <select
                        name="nivel" value={form.nivel} onChange={handleChange}
                        className={`${inputNormal} appearance-none cursor-pointer`}
                    >
                        <option>Principiante</option>
                        <option>Intermedio</option>
                        <option>Avanzado</option>
                    </select>
                </div>

                {/* Acepta Términos */}
                <div className="flex flex-col gap-1 md:col-span-2 mt-2">
                    <div className="flex items-center gap-3">
                        <input
                            type="checkbox" checked={form.aceptaTerminos}
                            onChange={e => {
                                setForm({ ...form, aceptaTerminos: e.target.checked })
                                if (errores.aceptaTerminos && e.target.checked) {
                                    setErrores({ ...errores, aceptaTerminos: undefined })
                                }
                            }}
                            className="accent-indigo-500 w-4 h-4"
                        />
                        <label className="text-sm text-gray-400">Acepto los términos y condiciones del evento</label>
                    </div>
                    {errores.aceptaTerminos && <span className="text-red-400 text-xs mt-1">{errores.aceptaTerminos}</span>}
                </div>

                {/* Botón Submit */}
                <div className="md:col-span-2 mt-2">
                    <button
                        onClick={handleSubmit}
                        className="bg-indigo-600 hover:bg-indigo-500 text-white font-semibold px-8 py-2.5 rounded-lg shadow-md shadow-indigo-900/40 hover:shadow-indigo-800/50 transition-all duration-200 cursor-pointer"
                    >
                        {participanteAEditar ? 'Actualizar' : 'Registrar Participante'}
                    </button>
                </div>

            </div>
        </div>
    )
}

export default Formulario
