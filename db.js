// db.js
const { Sequelize } = require('sequelize');

const sequelize = new Sequelize({
    dialect: 'sqlite',
    storage: './sms_db.sqlite', // database file created automatically
    logging: false,
});

sequelize.authenticate()
    .then(() => console.log('SQLite database connected!'))
    .catch(err => console.error('Database connection error:', err));

module.exports = sequelize;



