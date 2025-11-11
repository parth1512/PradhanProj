const express = require('express');
const { body, validationResult } = require('express-validator');
const Contact = require('../models/Contact');
const auth = require('../middleware/auth');

const router = express.Router();

// Get all contacts for user
router.get('/', auth, async (req, res) => {
  try {
    const contacts = await Contact.find({ userId: req.user.userId }).sort({ createdAt: -1 });
    res.json(contacts);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Add new contact
router.post('/', [
  auth,
  body('name').trim().notEmpty().withMessage('Name is required'),
  body('phone').notEmpty().withMessage('Phone number is required'),
  body('email').optional().isEmail().withMessage('Please provide a valid email')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { name, phone, email, relationship, isPrimary } = req.body;

    // Clean phone number: remove spaces and ensure proper format
    let cleanPhone = phone ? phone.trim().replace(/\s+/g, '') : phone;
    // Ensure phone starts with + for international format
    if (cleanPhone && !cleanPhone.startsWith('+')) {
      // If it starts with a number, assume it needs country code
      // For now, keep as is but log a warning
      console.log(`⚠️ Phone number ${cleanPhone} doesn't start with +. Consider adding country code.`);
    }

    // If this is set as primary, unset other primary contacts
    if (isPrimary) {
      await Contact.updateMany(
        { userId: req.user.userId },
        { isPrimary: false }
      );
    }

    const contact = new Contact({
      userId: req.user.userId,
      name,
      phone: cleanPhone,
      email: email || undefined,
      relationship,
      isPrimary: isPrimary || false
    });

    await contact.save();
    res.status(201).json(contact);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Update contact
router.put('/:id', [
  auth,
  body('name').optional().trim().notEmpty(),
  body('phone').optional().notEmpty(),
  body('email').optional().isEmail().withMessage('Please provide a valid email')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const contact = await Contact.findOne({
      _id: req.params.id,
      userId: req.user.userId
    });

    if (!contact) {
      return res.status(404).json({ message: 'Contact not found' });
    }

    const { name, phone, email, relationship, isPrimary } = req.body;

    if (name) contact.name = name;
    if (phone) {
      // Clean phone number: remove spaces
      let cleanPhone = phone.trim().replace(/\s+/g, '');
      contact.phone = cleanPhone;
      if (!cleanPhone.startsWith('+')) {
        console.log(`⚠️ Phone number ${cleanPhone} doesn't start with +. Consider adding country code.`);
      }
    }
    if (email !== undefined) contact.email = email || undefined;
    if (relationship !== undefined) contact.relationship = relationship;
    if (isPrimary !== undefined) {
      if (isPrimary) {
        await Contact.updateMany(
          { userId: req.user.userId, _id: { $ne: req.params.id } },
          { isPrimary: false }
        );
      }
      contact.isPrimary = isPrimary;
    }

    await contact.save();
    res.json(contact);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Delete contact
router.delete('/:id', auth, async (req, res) => {
  try {
    const contact = await Contact.findOneAndDelete({
      _id: req.params.id,
      userId: req.user.userId
    });

    if (!contact) {
      return res.status(404).json({ message: 'Contact not found' });
    }

    res.json({ message: 'Contact deleted successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;

