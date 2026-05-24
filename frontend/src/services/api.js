import axios from 'axios';

const api = axios.create({
    baseURL: 'http://localhost:5000/api',
});

// Demo mock data
const mockData = {
    dashboardStats: {
        stats: { totalMenuItems: 42, availableDishes: 38, activeOffers: 5, totalCategories: 12 },
        trendingCategories: [{ name: 'Pizza', item_count: 15 }, { name: 'Burgers', item_count: 12 }, { name: 'Desserts', item_count: 8 }],
        recentlyUpdated: [{ id: 1, name: 'Truffle Burger', updated_at: new Date().toISOString() }, { id: 2, name: 'Margherita Pizza', updated_at: new Date().toISOString() }]
    },
    categories: [
        { id: 1, name: 'Fast Food', description: 'Quick bites', status: 'active' },
        { id: 2, name: 'Desserts', description: 'Sweet treats', status: 'active' }
    ],
    menuItems: [
        { id: 1, name: 'Classic Burger', description: 'Beef patty with cheese', category_name: 'Fast Food', cuisine_name: 'American', food_type: 'non-veg', status: 'available' },
        { id: 2, name: 'Veg Pizza', description: 'Cheese and veggies', category_name: 'Fast Food', cuisine_name: 'Italian', food_type: 'veg', status: 'available' }
    ]
};

api.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) config.headers.Authorization = `Bearer ${token}`;
    
    // Intercept requests for demo purposes if backend is down
    if (config.url === '/auth/login') {
        return Promise.reject({ config, isMock: true, data: { user: { id: 1, name: 'Admin Demo', email: config.data.email, role: 'Admin' }, token: 'mock-token-123' }});
    }
    if (config.url === '/analytics/dashboard') {
        return Promise.reject({ config, isMock: true, data: mockData.dashboardStats });
    }
    if (config.url === '/categories') {
        return Promise.reject({ config, isMock: true, data: mockData.categories });
    }
    if (config.url === '/menu-items') {
        return Promise.reject({ config, isMock: true, data: mockData.menuItems });
    }
    if (config.url === '/cuisines' || config.url === '/offers' || config.url === '/ai-rules' || config.url === '/audit-logs') {
        return Promise.reject({ config, isMock: true, data: [] });
    }

    return config;
}, (error) => Promise.reject(error));

api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.isMock) {
            return Promise.resolve({ data: error.data });
        }
        if (error.response && error.response.status === 401) {
            localStorage.removeItem('token');
            localStorage.removeItem('user');
            window.location.href = '/login';
        }
        return Promise.reject(error);
    }
);

export default api;
