const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const path = require('path');
const { initializeDB } = require('./src/config/db');

require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(morgan('dev'));

// Static folder for uploaded images
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Routes
app.use('/api/auth', require('./src/routes/auth'));
app.use('/api/analytics', require('./src/routes/analytics'));
app.use('/api/categories', require('./src/routes/categories'));
app.use('/api/cuisines', require('./src/routes/cuisines'));
app.use('/api/menu-items', require('./src/routes/menuItems'));
app.use('/api/audit-logs', require('./src/routes/auditLogs'));
app.use('/api/offers', require('./src/routes/offers'));
app.use('/api/ai-rules', require('./src/routes/aiRules'));

// Basic Error Handler
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ message: 'Something went wrong!', error: err.message });
});

app.listen(PORT, async () => {
    console.log(`Server running on port ${PORT}`);
    await initializeDB();
});
