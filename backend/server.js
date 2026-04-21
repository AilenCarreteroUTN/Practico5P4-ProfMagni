import express from 'express';
import cors from 'cors';
import sqlite3 from 'sqlite3';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

// Fix for ES module __dirname
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();
const port = 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Initialize SQLite database
const dbPath = join(__dirname, 'database.sqlite');
const db = new sqlite3.Database(dbPath, (err) => {
    if (err) {
        console.error('Error al conectar con la base de datos:', err.message);
    } else {
        console.log('Conectado a la base de datos SQLite.');
        db.run(`
            CREATE TABLE IF NOT EXISTS participantes (
                id INTEGER PRIMARY KEY,
                nombre TEXT NOT NULL,
                email TEXT NOT NULL,
                edad INTEGER,
                pais TEXT,
                modalidad TEXT,
                tecnologias TEXT,
                nivel TEXT,
                aceptaTerminos BOOLEAN
            )
        `, (err) => {
            if (err) {
                console.error('Error al crear la tabla:', err.message);
            } else {
                console.log('Tabla participantes lista.');
            }
        });
    }
});

// Endpoints

// 1. Obtener participantes
app.get('/participantes', (req, res) => {
    db.all('SELECT * FROM participantes', [], (err, rows) => {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        // Tecnologias needs to be parsed back to an array in JS
        const participantesFormat = rows.map(p => ({
            ...p,
            tecnologias: p.tecnologias ? JSON.parse(p.tecnologias) : [],
            aceptaTerminos: Boolean(p.aceptaTerminos)
        }));
        res.json(participantesFormat);
    });
});

// 2. Crear participante
app.post('/participantes', (req, res) => {
    const { id, nombre, email, edad, pais, modalidad, tecnologias, nivel, aceptaTerminos } = req.body;
    
    // Convert tecnologias array to JSON string for SQLite
    const techString = JSON.stringify(tecnologias || []);
    const aceptaTerminosInt = aceptaTerminos ? 1 : 0;
    
    const query = `
        INSERT INTO participantes (id, nombre, email, edad, pais, modalidad, tecnologias, nivel, aceptaTerminos)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;
    
    // SQLite can auto-generate IDs or we provide the existing ID from frontend
    // Use the ID provided by user or current timestamp
    const recordId = id || Date.now();
    
    db.run(query, [recordId, nombre, email, edad, pais, modalidad, techString, nivel, aceptaTerminosInt], function(err) {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        res.status(201).json({ 
            id: recordId, 
            nombre, email, edad, pais, modalidad, 
            tecnologias: tecnologias || [], 
            nivel, aceptaTerminos 
        });
    });
});

// 3. Modificar participante por ID
app.put('/participantes/:id', (req, res) => {
    const id = req.params.id;
    const { nombre, email, edad, pais, modalidad, tecnologias, nivel, aceptaTerminos } = req.body;
    
    // Convert tecnologias array to JSON string for SQLite
    const techString = JSON.stringify(tecnologias || []);
    const aceptaTerminosInt = aceptaTerminos ? 1 : 0;
    
    const query = `
        UPDATE participantes 
        SET nombre = ?, email = ?, edad = ?, pais = ?, modalidad = ?, tecnologias = ?, nivel = ?, aceptaTerminos = ?
        WHERE id = ?
    `;
    
    db.run(query, [nombre, email, edad, pais, modalidad, techString, nivel, aceptaTerminosInt, id], function(err) {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        res.json({ 
            id: Number(id), 
            nombre, email, edad, pais, modalidad, 
            tecnologias: tecnologias || [], 
            nivel, aceptaTerminos 
        });
    });
});

// 4. Eliminar participante por ID
app.delete('/participantes/:id', (req, res) => {
    const id = req.params.id;
    db.run('DELETE FROM participantes WHERE id = ?', id, function(err) {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        res.json({ message: 'Participante eliminado exitosamente', changes: this.changes });
    });
});

// 4. Resetear base de datos
app.delete('/participantes', (req, res) => {
    db.run('DELETE FROM participantes', [], function(err) {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        res.json({ message: 'Todos los participantes fueron eliminados', changes: this.changes });
    });
});

// Start server
app.listen(port, () => {
    console.log(`Backend en ejecución en http://localhost:${port}`);
});
