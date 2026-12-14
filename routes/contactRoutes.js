// Routes for the contact form. Mounted at /contact in app.js,
// so '/' here means /contact.
const express = require('express');
const contactController = require('../controllers/contactController');

const router = express.Router();

router.get('/', contactController.getContactForm);  // GET  /contact - show form
router.post('/', contactController.submitContact);  // POST /contact - handle form

module.exports = router;
