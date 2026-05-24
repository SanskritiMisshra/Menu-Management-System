const express = require('express');
const router = express.Router();
const menuItemsController = require('../controllers/menuItemsController');
const { authenticateJWT, authorizeRoles } = require('../middleware/auth');
const upload = require('../middleware/upload');

router.use(authenticateJWT);
router.use(authorizeRoles('Admin'));

router.get('/', menuItemsController.getAllMenuItems);
router.post('/', upload.single('image'), menuItemsController.createMenuItem);
router.put('/:id', upload.single('image'), menuItemsController.updateMenuItem);
router.delete('/:id', menuItemsController.deleteMenuItem);

module.exports = router;
