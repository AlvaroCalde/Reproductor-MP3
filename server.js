const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;

// Servir archivos estáticos desde la carpeta 'public'
app.use(express.static(path.join(__dirname, 'public')));

// API para listar automáticamente las canciones de 'public/music'
app.get('/api/songs', (req, res) => {
    const musicFolder = path.join(__dirname, 'public', 'music');

    fs.readdir(musicFolder, (err, files) => {
        if (err) {
            return res.status(500).json({ error: 'No se pudo leer la carpeta de música' });
        }

        // Filtrar archivos .mp3 y .m4a (sin distinguir mayúsculas/minúsculas)
        const audioFiles = files.filter(file => {
            const lower = file.toLowerCase();
            return lower.endsWith('.mp3') || lower.endsWith('.m4a');
        });

        const songs = audioFiles.map(file => {
            const baseName = file.replace(/\.(mp3|m4a)$/i, '');
            const parts = baseName.split(' - ');

            return {
                name: parts[0].trim(),
                artist: parts.length > 1 ? parts.slice(1).join(' - ').trim() : 'Desconocido',
                src: `./music/${encodeURIComponent(file)}`
            };
        });

        res.json(songs);
    });
});

app.listen(PORT, () => {
    console.log(`¡Servidor encendido! Entra a http://localhost:${PORT}`);
});
