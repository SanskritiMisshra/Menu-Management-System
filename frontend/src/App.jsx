import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import AdminLayout from './layouts/AdminLayout';
import LandingPage from './pages/LandingPage';
import AdminLogin from './pages/AdminLogin';
import UserLogin from './pages/UserLogin';
import UserSignup from './pages/UserSignup';
import Dashboard from './pages/Dashboard';
import Categories from './pages/Categories';
import Cuisines from './pages/Cuisines';
import MenuItems from './pages/MenuItems';
import Offers from './pages/Offers';
import AIRules from './pages/AIRules';
import AuditLogs from './pages/AuditLogs';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Pages */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/user/login" element={<UserLogin />} />
        <Route path="/user/signup" element={<UserSignup />} />

        {/* Admin Dashboard (Protected) */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="categories" element={<Categories />} />
          <Route path="cuisines" element={<Cuisines />} />
          <Route path="menu-items" element={<MenuItems />} />
          <Route path="offers" element={<Offers />} />
          <Route path="ai-rules" element={<AIRules />} />
          <Route path="audit-logs" element={<AuditLogs />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
