const { pool } = require('../config/db');
const auditLog = require('../middleware/audit');

exports.getAllCuisines = async (req, res) => {
    try {
        const [rows] = await pool.query(`SELECT * FROM cuisines WHERE deleted_at IS NULL`);
        res.json(rows);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

exports.createCuisine = async (req, res) => {
    try {
        const { name, status } = req.body;
        const user_id = req.user.id;
        const user_ip = req.ip || req.connection.remoteAddress;

        const [result] = await pool.query(
            `INSERT INTO cuisines (name, status, created_by, created_ip) VALUES (?, ?, ?, ?)`,
            [name, status || 'active', user_id, user_ip]
        );

        await auditLog(req, 'CREATE', 'cuisine', result.insertId, req.body);
        
        res.status(201).json({ message: 'Cuisine created successfully', id: result.insertId });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

exports.updateCuisine = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, status } = req.body;
        const user_id = req.user.id;
        const user_ip = req.ip || req.connection.remoteAddress;

        await pool.query(
            `UPDATE cuisines SET name = ?, status = ?, updated_by = ?, updated_ip = ? WHERE id = ? AND deleted_at IS NULL`,
            [name, status, user_id, user_ip, id]
        );

        await auditLog(req, 'UPDATE', 'cuisine', id, req.body);

        res.json({ message: 'Cuisine updated successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

exports.deleteCuisine = async (req, res) => {
    try {
        const { id } = req.params;
        const user_id = req.user.id;
        const user_ip = req.ip || req.connection.remoteAddress;

        await pool.query(
            `UPDATE cuisines SET deleted_at = NOW(), updated_by = ?, updated_ip = ? WHERE id = ?`,
            [user_id, user_ip, id]
        );

        await auditLog(req, 'DELETE', 'cuisine', id, { action: 'soft_delete' });

        res.json({ message: 'Cuisine deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};
