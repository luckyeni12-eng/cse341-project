require('dotenv').config();
const mongoose = require('mongoose');
const Contact = require('./models/contact');

const sampleContacts = [
  {
    firstName: "Ada",
    lastName: "Lovelace",
    email: "ada.lovelace@example.com",
    favoriteColor: "Blue",
    birthday: "1815-12-10"
  },
  {
    firstName: "Alan",
    lastName: "Turing",
    email: "alan.turing@example.com",
    favoriteColor: "Green",
    birthday: "1912-06-23"
  },
  {
    firstName: "Grace",
    lastName: "Hopper",
    email: "grace.hopper@example.com",
    favoriteColor: "Red",
    birthday: "1906-12-09"
  }
];

async function seed() {
  const uri = process.env.MONGO_URI;
  if (!uri) {
    console.error("MONGO_URI not set in .env");
    process.exit(1);
  }

  try {
    await mongoose.connect(uri);
    console.log('Connected to MongoDB for seeding');

    // Optional: clear existing contacts (comment out if you don't want that)
    await Contact.deleteMany({});
    console.log('Cleared contacts collection');

    const docs = await Contact.insertMany(sampleContacts);
    console.log(`Inserted ${docs.length} contacts`);
    process.exit(0);
  } catch (err) {
    console.error('Seed failed:', err);
    process.exit(1);
  }
}

seed();