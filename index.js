// const express = require('express');
// const app = express();
// require('dotenv').config();

// const connectDB = require('./config/db')
// const dns = require('dns');
// dns.setServers(['1.1.1.1', '8.8.8.8']);

// connectDB();

// app.listen(5000, () => {
//     console.log('server is running on port 5000')
// });

const express = require('express');
const app = express();
require('dotenv').config();

const connectDB = require('./config/db');
const User = require('./models/User');

const dns = require('dns');
dns.setServers(['1.1.1.1', '8.8.8.8']);

connectDB();

app.use(express.json());

// Create User API
app.post('/users', async (req, res) => {
    try {
        const user = await User.create({
            name: req.body.name,
            email: req.body.email,
            age: req.body.age
        });

        res.status(201).json({
            success: true,
            data: user
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

app.listen(5000, () => {
    console.log('server is running on port 5000');
});