import express from 'express';
import musicRoutes from './routes/music.js';

const app = express();
const PORT = 1992;

// Middleware to parse JSON bodies
app.use(express.json());

// Routes
app.use('/music', musicRoutes);

// Root route for sanity check
app.get('/', (req, res) => {
    res.json({ message: 'Welcome to the Music API' });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});