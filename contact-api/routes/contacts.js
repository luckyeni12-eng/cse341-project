const express = require('express');
const router = express.Router();
const Contact = require('../models/contact');
const mongoose = require('mongoose');

// GET /api/contacts  -> get all contacts (supports optional query: ?limit=10&skip=0)
router.get('/', async (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 0;
    const skip = parseInt(req.query.skip) || 0;
    const contacts = await Contact.find().skip(skip).limit(limit).sort({ lastName: 1, firstName: 1 });
    res.json(contacts);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

// GET /api/contacts/:id  -> get single contact by id
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) return res.status(400).json({ message: 'Invalid ID' });

    const contact = await Contact.findById(id);
    if (!contact) return res.status(404).json({ message: 'Contact not found' });

    res.json(contact);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;