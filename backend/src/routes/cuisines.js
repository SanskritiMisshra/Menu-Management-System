const express = require('express');
const router = express.Router();
const cuisinesController = require('../controllers/cuisinesController');
const { authenticateJWT, authorizeRoles } = require('../middleware/auth');

router.use(authenticateJWT);
router.use(authorizeRoles('Admin'));

router.get('/', cuisinesController.getAllCuisines);
router.post('/', cuisinesController.createCuisine);
router.put('/:id', cuisinesController.updateCuisine);
router.delete('/:id', cuisinesController.deleteCuisine);

module.exports = router;
