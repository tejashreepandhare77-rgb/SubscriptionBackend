// server.js
const express = require('express');
const cors = require('cors');
const sequelize = require('./db'); // Sequelize instance
const subscriptionRoutes = require('./routes/subscriptions');

const app = express();
const PORT = 5000;

// Middleware
app.use(cors()); // Enable cross-origin requests
app.use(express.json()); // Parse JSON bodies

// Routes
app.use('/api/subscriptions', subscriptionRoutes);

// Root route (optional)
app.get('/', (req, res) => {
    res.send('Subscription Management System API is running');
});

// Sync database and start server
sequelize.sync({ alter: true })
    .then(() => {
        console.log('Database synced');
        app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
    })
    .catch(err => {
        console.error('Unable to connect to the database:', err);
    });
