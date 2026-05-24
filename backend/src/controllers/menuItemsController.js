const { pool } = require('../config/db');
const auditLog = require('../middleware/audit');

exports.getAllMenuItems = async (req, res) => {
    try {
        const [rows] = await pool.query(`
            SELECT m.*, c.name as category_name, cu.name as cuisine_name 
            FROM menu_items m 
            LEFT JOIN categories c ON m.category_id = c.id 
            LEFT JOIN cuisines cu ON m.cuisine_id = cu.id
            WHERE m.deleted_at IS NULL
        `);
        res.json(rows);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

exports.createMenuItem = async (req, res) => {
    try {
        const { name, description, cuisine_id, category_id, food_type, status } = req.body;
        const image = req.file ? '/uploads/' + req.file.filename : null;
        const user_id = req.user.id;
        const user_ip = req.ip || req.connection.remoteAddress;

        const [result] = await pool.query(
            `INSERT INTO menu_items (name, description, image, cuisine_id, category_id, food_type, status, created_by, created_ip) 
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
            [name, description, image, cuisine_id, category_id, food_type, status || 'available', user_id, user_ip]
        );

        await auditLog(req, 'CREATE', 'menu_item', result.insertId, req.body);
        
        res.status(201).json({ message: 'Menu item created successfully', id: result.insertId });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

exports.updateMenuItem = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, description, cuisine_id, category_id, food_type, status } = req.body;
        const user_id = req.user.id;
        const user_ip = req.ip || req.connection.remoteAddress;

        let query = `UPDATE menu_items SET name = ?, description = ?, cuisine_id = ?, category_id = ?, food_type = ?, status = ?, updated_by = ?, updated_ip = ?`;
        let params = [name, description, cuisine_id, category_id, food_type, status, user_id, user_ip];

        if (req.file) {
            query += `, image = ?`;
            params.push('/uploads/' + req.file.filename);
        }

        query += ` WHERE id = ? AND deleted_at IS NULL`;
        params.push(id);

        await pool.query(query, params);

        await auditLog(req, 'UPDATE', 'menu_item', id, req.body);

        res.json({ message: 'Menu item updated successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

exports.deleteMenuItem = async (req, res) => {
    try {
        const { id } = req.params;
        const user_id = req.user.id;
        const user_ip = req.ip || req.connection.remoteAddress;

        await pool.query(
            `UPDATE menu_items SET deleted_at = NOW(), updated_by = ?, updated_ip = ? WHERE id = ?`,
            [user_id, user_ip, id]
        );

        await auditLog(req, 'DELETE', 'menu_item', id, { action: 'soft_delete' });

        res.json({ message: 'Menu item deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};
