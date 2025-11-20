import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import LoginPage from '../pages/LoginPage';
import DashboardPage from '../pages/DashboardPage';
import ProductsPage from '../pages/ProductsPage';
import NotAuthorizedPage from '../pages/NotAuthorizedPage';
import ProtectedRoute from './ProtectedRoute';
import RoleRoute from './RoleRoute';
import AppLayout from '../components/Layout/AppLayout';

const AppRouter: React.FC = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public route */}
        <Route path="/login" element={<LoginPage />} />

        {/* Protected routes inside layout */}
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <AppLayout />
            </ProtectedRoute>
          }
        >
          <Route
            index
            element={
              <RoleRoute allowedRoles={['MANAGER']}>
                <DashboardPage />
              </RoleRoute>
            }
          />
          <Route
            path="products"
            element={
              <RoleRoute allowedRoles={['MANAGER', 'STORE_KEEPER']}>
                <ProductsPage />
              </RoleRoute>
            }
          />
        </Route>

        <Route path="/not-authorized" element={<NotAuthorizedPage />} />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  );
};

export default AppRouter;
