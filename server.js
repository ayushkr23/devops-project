const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// In-memory database for simplicity
let notes = [
    { id: 1, text: 'Welcome to your DevOps Notes App!' },
    { id: 2, text: 'This app is deployed via Jenkins CI/CD.' }
];

// Get all notes
app.get('/api/notes', (req, res) => {
    res.json(notes);
});

// Add a new note
app.post('/api/notes', (req, res) => {
    const { text } = req.body;
    if (!text) {
        return res.status(400).json({ error: 'Text is required' });
    }
    const newNote = {
        id: Date.now(),
        text
    };
    notes.push(newNote);
    res.status(201).json(newNote);
});

// Delete a note
app.delete('/api/notes/:id', (req, res) => {
    const id = parseInt(req.params.id, 10);
    const initialLength = notes.length;
    notes = notes.filter(note => note.id !== id);
    
    if (notes.length < initialLength) {
        res.status(200).json({ message: 'Note deleted' });
    } else {
        res.status(404).json({ error: 'Note not found' });
    }
});

// For testing purposes
if (require.main === module) {
    app.listen(PORT, () => {
        console.log(`Server is running on http://localhost:${PORT}`);
    });
}

module.exports = app;
