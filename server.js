// --- Liyans Properties Backend Server ---

const express = require('express');
const bodyParser = require('body-parser');
const { Pool } = require('pg');
const path = require('path');

const app = express();
const port = process.env.PORT || 3000;

// --- Middleware ---
// Serve static files from the 'public' directory
app.use(express.static(path.join(__dirname, 'public')));
// Parse JSON bodies
app.use(bodyParser.json());


// --- PostgreSQL Database Connection ---
// IMPORTANT: You must configure these settings with your own PostgreSQL database credentials.
// You can use environment variables for better security.
const pool = new Pool({
    user: process.env.DB_USER || 'postgres',
    host: process.env.DB_HOST || 'localhost',
    database: process.env.DB_NAME || 'liyans_properties',
    password: process.env.DB_PASSWORD || 'your_password', // <-- CHANGE THIS
    port: process.env.DB_PORT || 5432,
});

/*
 * --- DATABASE SETUP INSTRUCTIONS ---
 *
 * 1. Install PostgreSQL on your system if you haven't already.
 *
 * 2. Open a PostgreSQL terminal (like psql) and create a new database:
 *    CREATE DATABASE liyans_properties;
 *
 * 3. Connect to your new database:
 *    \c liyans_properties
 *
 * 4. Create the 'registrations' table with the following SQL command:
 *
 *    CREATE TABLE registrations (
 *        id SERIAL PRIMARY KEY,
 *        full_name VARCHAR(255) NOT NULL,
 *        email VARCHAR(255) NOT NULL,
 *        budget VARCHAR(100),
 *        message TEXT,
 *        created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
 *    );
 *
 * 5. Update the connection details in the `pool` object above or set environment variables.
 *
 */

// --- API Routes ---

// Route to handle lead form submissions
app.post('/register', async (req, res) => {
    const { fullName, email, budget, message } = req.body;

    // Basic validation
    if (!fullName || !email) {
        return res.status(400).json({ success: false, message: 'Full name and email are required.' });
    }

    const query = `
        INSERT INTO registrations(full_name, email, budget, message)
        VALUES($1, $2, $3, $4)
        RETURNING id;
    `;
    const values = [fullName, email, budget, message];

    try {
        const result = await pool.query(query, values);
        console.log(`Lead saved with ID: ${result.rows[0].id}`);
        res.status(201).json({ success: true, message: 'Registration successful!', leadId: result.rows[0].id });
    } catch (err) {
        console.error('DATABASE ERROR:', err);
        res.status(500).json({ success: false, message: 'An error occurred while saving your information.' });
    }
});

// Serve the main landing page
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});


// --- Start Server ---
app.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`);
    console.log('---');
    console.log('IMPORTANT: Ensure your PostgreSQL database is running and configured correctly.');
    console.log('See database setup instructions inside server.js');
    console.log('---');
});