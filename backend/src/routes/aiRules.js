const express = require('express');
const router = express.Router();
const aiRulesController = require('../controllers/aiRulesController');
const { authenticateJWT, authorizeRoles } = require('../middleware/auth');

router.use(authenticateJWT);
router.use(authorizeRoles('Admin'));

router.get('/', aiRulesController.getAllRules);
router.post('/', aiRulesController.createRule);
router.put('/:id', aiRulesController.updateRule);
router.delete('/:id', aiRulesController.deleteRule);

module.exports = router;
