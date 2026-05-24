const { pool } = require('../config/db');

exports.getDashboardStats = async (req, res) => {
    try {
        const queries = {
            totalMenuItems: 'SELECT COUNT(*) as count FROM menu_items WHERE deleted_at IS NULL',
            availableDishes: 'SELECT COUNT(*) as count FROM menu_items WHERE status = "available" AND deleted_at IS NULL',
            activeOffers: 'SELECT COUNT(*) as count FROM offers WHERE status = "active" AND deleted_at IS NULL AND end_date >= NOW()',
            totalCategories: 'SELECT COUNT(*) as count FROM categories WHERE deleted_at IS NULL',
            recentlyUpdated: `
                SELECT id, name, updated_at 
                FROM menu_items 
                WHERE deleted_at IS NULL 
                ORDER BY updated_at DESC LIMIT 5
            `,
            trendingCategories: `
                SELECT c.name, COUNT(m.id) as item_count 
                FROM categories c 
                LEFT JOIN menu_items m ON c.id = m.category_id AND m.deleted_at IS NULL
                WHERE c.deleted_at IS NULL 
                GROUP BY c.id 
                ORDER BY item_count DESC LIMIT 5
            `
        };

        const [[{ count: totalMenuItems }]] = await pool.query(queries.totalMenuItems);
        const [[{ count: availableDishes }]] = await pool.query(queries.availableDishes);
        const [[{ count: activeOffers }]] = await pool.query(queries.activeOffers);
        const [[{ count: totalCategories }]] = await pool.query(queries.totalCategories);
        const [recentlyUpdated] = await pool.query(queries.recentlyUpdated);
        const [trendingCategories] = await pool.query(queries.trendingCategories);

        res.json({
            stats: {
                totalMenuItems,
                availableDishes,
                activeOffers,
                totalCategories
            },
            trendingCategories,
            recentlyUpdated
        });
    } catch (error) {
        console.error('Analytics error:', error);
        res.status(500).json({ message: 'Server error' });
    }
};
