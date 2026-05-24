const express = require('express');
const router = express.Router();
const offersController = require('../controllers/offersController');
const { authenticateJWT, authorizeRoles } = require('../middleware/auth');

router.use(authenticateJWT);
router.use(authorizeRoles('Admin'));

router.get('/', offersController.getAllOffers);
router.post('/', offersController.createOffer);
router.put('/:id', offersController.updateOffer);
router.delete('/:id', offersController.deleteOffer);

module.exports = router;
