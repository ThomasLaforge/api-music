import express from 'express';
import Music from '../models/music.js';

const router = express.Router();

// Validation middleware
const validateMusic = (req, res, next) => {
    const { title, artist, album, year } = req.body;
    if (!title || !artist || !album || !year) {
        return res.status(400).json({ error: 'Missing required fields: title, artist, album, year' });
    }
    if (typeof year !== 'number') {
        return res.status(400).json({ error: 'Year must be a number' });
    }
    next();
};

// GET /music - Read all music
router.get('/', (req, res) => {
    const musicList = Music.findAll();
    res.json(musicList);
});

// GET /music/:id - Read music by ID
router.get('/:id', (req, res) => {
    const music = Music.findById(req.params.id);
    if (!music) {
        return res.status(404).json({ error: 'Music not found' });
    }
    res.json(music);
});

// POST /music - Create music
router.post('/', validateMusic, (req, res) => {
    try {
        const newMusic = Music.create(req.body);
        res.status(201).json(newMusic);
    } catch (error) {
        res.status(500).json({ error: 'Failed to create music' });
    }
});

// PUT /music/:id - Update music by ID
router.put('/:id', validateMusic, (req, res) => {
    const updatedMusic = Music.update(req.params.id, req.body);
    if (!updatedMusic) {
        return res.status(404).json({ error: 'Music not found' });
    }
    res.json(updatedMusic);
});

// DELETE /music/:id - Delete music by ID
router.delete('/:id', (req, res) => {
    const deletedMusic = Music.remove(req.params.id);
    if (!deletedMusic) {
        return res.status(404).json({ error: 'Music not found' });
    }
    res.status(204).send(); // No content
});

export default router;