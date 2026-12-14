// Routes for pages: only map URL + method to a controller function.
const express = require('express');
const pageController = require('../controllers/pageController');

const router = express.Router();

router.get('/', pageController.getHome);
router.get('/about', pageController.getAbout);
router.get('/search', pageController.search);   // query parameter: /search?q=almaty
router.get('/item/:id', pageController.getItem); // route parameter: /item/5

module.exports = router;
