const { pool } = require('../config/db');
const auditLog = require('../middleware/audit');

exports.getAllOffers = async (req, res) => {
    try {
        const [rows] = await pool.query(`SELECT * FROM offers WHERE deleted_at IS NULL`);
        res.json(rows);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

exports.createOffer = async (req, res) => {
    try {
        const { title, description, discount_percentage, start_date, end_date, status } = req.body;
        const user_id = req.user.id;
        const user_ip = req.ip || req.connection.remoteAddress;

        const [result] = await pool.query(
            `INSERT INTO offers (title, description, discount_percentage, start_date, end_date, status, created_by, created_ip) 
             VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
            [title, description, discount_percentage, start_date, end_date, status || 'active', user_id, user_ip]
        );

        await auditLog(req, 'CREATE', 'offer', result.insertId, req.body);
        
        res.status(201).json({ message: 'Offer created successfully', id: result.insertId });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

exports.updateOffer = async (req, res) => {
    try {
        const { id } = req.params;
        const { title, description, discount_percentage, start_date, end_date, status } = req.body;
        const user_id = req.user.id;
        const user_ip = req.ip || req.connection.remoteAddress;

        await pool.query(
            `UPDATE offers 
             SET title = ?, description = ?, discount_percentage = ?, start_date = ?, end_date = ?, status = ?, updated_by = ?, updated_ip = ? 
             WHERE id = ? AND deleted_at IS NULL`,
            [title, description, discount_percentage, start_date, end_date, status, user_id, user_ip, id]
        );

        await auditLog(req, 'UPDATE', 'offer', id, req.body);

        res.json({ message: 'Offer updated successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

exports.deleteOffer = async (req, res) => {
    try {
        const { id } = req.params;
        const user_id = req.user.id;
        const user_ip = req.ip || req.connection.remoteAddress;

        await pool.query(
            `UPDATE offers SET deleted_at = NOW(), updated_by = ?, updated_ip = ? WHERE id = ?`,
            [user_id, user_ip, id]
        );

        await auditLog(req, 'DELETE', 'offer', id, { action: 'soft_delete' });

        res.json({ message: 'Offer deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};
