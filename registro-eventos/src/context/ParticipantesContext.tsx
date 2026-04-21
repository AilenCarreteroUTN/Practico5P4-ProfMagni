import { createContext, useContext, useReducer, useState, useEffect, type ReactNode } from 'react';
import { Participante } from '../models/Participante';
import { participantesReducer } from '../reducers/participantesReducer';

interface ContextType {
    participantes: Participante[];
    participanteAEditar: Participante | null;
    agregar: (p: Participante) => void;
    eliminar: (id: number) => void;
    resetear: () => void;
    editar: (p: Participante) => void;
    seleccionarParaEditar: (p: Participante | null) => void;
}

const ParticipantesContext = createContext<ContextType | undefined>(undefined);

export function ParticipantesProvider({ children }: { children: ReactNode }) {
    const [participantes, dispatch] = useReducer(participantesReducer, []);
    const [participanteAEditar, setParticipanteAEditar] = useState<Participante | null>(null);

    useEffect(() => {
        // Cargar participantes del backend
        fetch('http://localhost:3001/participantes')
            .then(res => res.json())
            .then(data => {
                const parsed = data.map((p: any) => new Participante(
                    p.nombre, p.email, p.edad, p.pais, p.modalidad, p.tecnologias, p.nivel, p.aceptaTerminos, p.id
                ))
                dispatch({ type: 'SET', payload: parsed });
            })
            .catch(error => console.error('Error fetching participantes:', error));
    }, []);

    const agregar = async (p: Participante) => {
        try {
            const res = await fetch('http://localhost:3001/participantes', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(p),
            });
            if (res.ok) {
                const data = await res.json();
                const nuevop = new Participante(
                    data.nombre, data.email, data.edad, data.pais, data.modalidad, 
                    data.tecnologias, data.nivel, data.aceptaTerminos, data.id
                );
                dispatch({ type: 'AGREGAR', payload: nuevop });
            }
        } catch (error) {
            console.error('Error adding participante:', error);
        }
    };

    const eliminar = async (id: number) => {
        try {
            const res = await fetch(`http://localhost:3001/participantes/${id}`, {
                method: 'DELETE',
            });
            if (res.ok) {
                dispatch({ type: 'ELIMINAR', payload: id });
            }
        } catch (error) {
            console.error('Error deleting participante:', error);
        }
    };

    const resetear = async () => {
        try {
            const res = await fetch('http://localhost:3001/participantes', {
                method: 'DELETE',
            });
            if (res.ok) {
                dispatch({ type: 'RESET', payload: [] });
            }
        } catch (error) {
            console.error('Error resetting participantes:', error);
        }
    };

    const editar = async (p: Participante) => {
        try {
            const res = await fetch(`http://localhost:3001/participantes/${p.id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(p),
            });
            if (res.ok) {
                const data = await res.json();
                const updatedP = new Participante(
                    data.nombre, data.email, data.edad, data.pais, data.modalidad, 
                    data.tecnologias, data.nivel, data.aceptaTerminos, data.id
                );
                dispatch({ type: 'EDITAR', payload: updatedP });
                setParticipanteAEditar(null);
            }
        } catch (error) {
            console.error('Error editing participante:', error);
        }
    };

    const seleccionarParaEditar = (p: Participante | null) => {
        setParticipanteAEditar(p);
    };

    return (
        <ParticipantesContext.Provider value={{ 
            participantes, 
            participanteAEditar, 
            agregar, 
            eliminar, 
            resetear, 
            editar, 
            seleccionarParaEditar 
        }}>
            {children}
        </ParticipantesContext.Provider>
    );
}

// Custom hook to use context
export function useParticipantes() {
    const context = useContext(ParticipantesContext);
    if (!context) {
        throw new Error('useParticipantes debe ser usado dentro de un ParticipantesProvider');
    }
    return context;
}
