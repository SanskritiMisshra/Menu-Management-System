const express = require('express');
const router = express.Router();
const auditLogsController = require('../controllers/auditLogsController');
const { authenticateJWT, authorizeRoles } = require('../middleware/auth');

router.use(authenticateJWT);
router.use(authorizeRoles('Admin'));

router.get('/', auditLogsController.getAllLogs);

module.exports = router;
