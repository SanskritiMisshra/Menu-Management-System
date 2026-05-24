const { pool } = require('../config/db');
const auditLog = require('../middleware/audit');

exports.getAllCategories = async (req, res) => {
    try {
        const [rows] = await pool.query(`
            SELECT c.*, p.name as parent_name 
            FROM categories c 
            LEFT JOIN categories p ON c.parent_id = p.id 
            WHERE c.deleted_at IS NULL
        `);
        // Build hierarchy or just return flat list for frontend to handle
        res.json(rows);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

exports.createCategory = async (req, res) => {
    try {
        const { parent_id, name, description, status } = req.body;
        const user_id = req.user.id;
        const user_ip = req.ip || req.connection.remoteAddress;

        const [result] = await pool.query(
            `INSERT INTO categories (parent_id, name, description, status, created_by, created_ip) 
             VALUES (?, ?, ?, ?, ?, ?)`,
            [parent_id || null, name, description, status || 'active', user_id, user_ip]
        );

        await auditLog(req, 'CREATE', 'category', result.insertId, req.body);
        
        res.status(201).json({ message: 'Category created successfully', id: result.insertId });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

exports.updateCategory = async (req, res) => {
    try {
        const { id } = req.params;
        const { parent_id, name, description, status } = req.body;
        const user_id = req.user.id;
        const user_ip = req.ip || req.connection.remoteAddress;

        await pool.query(
            `UPDATE categories 
             SET parent_id = ?, name = ?, description = ?, status = ?, updated_by = ?, updated_ip = ? 
             WHERE id = ? AND deleted_at IS NULL`,
            [parent_id || null, name, description, status, user_id, user_ip, id]
        );

        await auditLog(req, 'UPDATE', 'category', id, req.body);

        res.json({ message: 'Category updated successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

exports.deleteCategory = async (req, res) => {
    try {
        const { id } = req.params;
        const user_id = req.user.id;
        const user_ip = req.ip || req.connection.remoteAddress;

        // Soft Delete
        await pool.query(
            `UPDATE categories 
             SET deleted_at = NOW(), updated_by = ?, updated_ip = ? 
             WHERE id = ?`,
            [user_id, user_ip, id]
        );

        await auditLog(req, 'DELETE', 'category', id, { action: 'soft_delete' });

        res.json({ message: 'Category deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};
