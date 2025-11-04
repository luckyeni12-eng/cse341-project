require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const contactsRouter = require('./routes/contacts');

const app = express();
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/contacts', contactsRouter);

// Basic health route
app.get('/', (req, res) => res.send({ status: 'Contacts API Running' }));

const PORT = process.env.PORT || 3000;

async function start() {
  try {
    const uri = process.env.MONGO_URI;
    if (!uri) {
      console.error("MONGO_URI is not set. Put it in a .env file.");
      process.exit(1);
    }
    await mongoose.connect(uri, {
      // mongoose options left default for mongoose v7
    });
    console.log('Connected to MongoDB');

    app.listen(PORT, () => {
      console.log(`Server listening on port ${PORT}`);
    });
  } catch (err) {
    console.error('Failed to start server:', err);
    process.exit(1);
  }
}

start();