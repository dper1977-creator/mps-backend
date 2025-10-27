require('dotenv').config();
const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const donasiRoutes = require('./routes/donasiRoutes');
const relawanRoutes = require('./routes/relawanRoutes');

const app = express();
const PORT = process.env.PORT || 4000;

// Middleware
app.use(bodyParser.json());

// CORS Configuration - PERBAIKI BAGIAN INI
const corsOptions = {
    origin: ['http://localhost:63342', 'http://localhost:8080', 'http://127.0.0.1:63342', 'http://127.0.0.1:5500'], // Tambahkan semua origin yang mungkin
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With'],
    credentials: true,
    optionsSuccessStatus: 200
};

// Enable CORS with options
app.use(cors(corsOptions));

// Handle preflight requests
app.options('*', cors(corsOptions));

// Routes
app.use('/donasi', donasiRoutes);
app.use('/relawan', relawanRoutes);

// Root route
app.get('/', (req, res) => {
    res.json({ message: 'Donation and Volunteer API' });
});

// Error handling middleware
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ error: 'Something went wrong!' });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
    console.log(`CORS enabled for: ${corsOptions.origin.join(', ')}`);
});