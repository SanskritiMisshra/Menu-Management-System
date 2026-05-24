const { pool } = require('../config/db');
const auditLog = require('../middleware/audit');

exports.getAllRules = async (req, res) => {
    try {
        const [rows] = await pool.query(`
            SELECT r.*, c.name as category_name 
            FROM ai_recommendation_rules r 
            LEFT JOIN categories c ON r.recommended_category_id = c.id
            WHERE r.deleted_at IS NULL
            ORDER BY r.priority DESC
        `);
        res.json(rows);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

exports.createRule = async (req, res) => {
    try {
        const { rule_type, trigger_value, recommended_category_id, priority, status } = req.body;
        const user_id = req.user.id;
        const user_ip = req.ip || req.connection.remoteAddress;

        const [result] = await pool.query(
            `INSERT INTO ai_recommendation_rules (rule_type, trigger_value, recommended_category_id, priority, status, created_by, created_ip) 
             VALUES (?, ?, ?, ?, ?, ?, ?)`,
            [rule_type, trigger_value, recommended_category_id, priority || 0, status || 'active', user_id, user_ip]
        );

        await auditLog(req, 'CREATE', 'ai_rule', result.insertId, req.body);
        
        res.status(201).json({ message: 'Rule created successfully', id: result.insertId });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

exports.updateRule = async (req, res) => {
    try {
        const { id } = req.params;
        const { rule_type, trigger_value, recommended_category_id, priority, status } = req.body;
        const user_id = req.user.id;
        const user_ip = req.ip || req.connection.remoteAddress;

        await pool.query(
            `UPDATE ai_recommendation_rules 
             SET rule_type = ?, trigger_value = ?, recommended_category_id = ?, priority = ?, status = ?, updated_by = ?, updated_ip = ? 
             WHERE id = ? AND deleted_at IS NULL`,
            [rule_type, trigger_value, recommended_category_id, priority, status, user_id, user_ip, id]
        );

        await auditLog(req, 'UPDATE', 'ai_rule', id, req.body);

        res.json({ message: 'Rule updated successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

exports.deleteRule = async (req, res) => {
    try {
        const { id } = req.params;
        const user_id = req.user.id;
        const user_ip = req.ip || req.connection.remoteAddress;

        await pool.query(
            `UPDATE ai_recommendation_rules SET deleted_at = NOW(), updated_by = ?, updated_ip = ? WHERE id = ?`,
            [user_id, user_ip, id]
        );

        await auditLog(req, 'DELETE', 'ai_rule', id, { action: 'soft_delete' });

        res.json({ message: 'Rule deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};
