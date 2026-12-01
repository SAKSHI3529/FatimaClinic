import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { Home } from '../pages/Home';
import { AboutUs } from '../pages/AboutUs';
import { TreatmentsPage } from '../pages/TreatmentsPage';
import { TreatmentDetailPage } from '../pages/TreatmentDetailPage';
import { ProductsPage } from '../pages/ProductsPage';
import { ProductDetailPage } from '../pages/ProductDetailPage';
import { BookAppointmentPage } from '../pages/BookAppointmentPage';
import { ContactPage } from '../pages/ContactPage';
import { AdminDashboard } from '../pages/AdminDashboard';
import { AdminLogin } from '../pages/AdminLogin';

export const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<AboutUs />} />
      <Route path="/treatments" element={<TreatmentsPage />} />
      <Route path="/treatments/:slug" element={<TreatmentDetailPage />} />
      <Route path="/treatment/:slug" element={<TreatmentDetailPage />} />
      <Route path="/products" element={<ProductsPage />} />
      <Route path="/products/:slug" element={<ProductDetailPage />} />
      <Route path="/book-appointment" element={<BookAppointmentPage />} />
      <Route path="/contact" element={<ContactPage />} />
      
      {/* Protected Admin Section */}
      <Route path="/admin" element={<AdminDashboard />} />
      <Route path="/admin/login" element={<AdminLogin />} />

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};
