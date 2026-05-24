const { pool } = require('../config/db');

const auditLog = async (req, action_type, entity_type, entity_id, details = null) => {
    try {
        const user_id = req.user ? req.user.id : null;
        const user_ip = req.ip || req.connection.remoteAddress;

        await pool.query(
            `INSERT INTO audit_logs (user_id, action_type, entity_type, entity_id, user_ip, details) 
             VALUES (?, ?, ?, ?, ?, ?)`,
            [user_id, action_type, entity_type, entity_id, user_ip, details ? JSON.stringify(details) : null]
        );
    } catch (error) {
        console.error('Error creating audit log:', error);
    }
};

module.exports = auditLog;
