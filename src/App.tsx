import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ServicesPage } from './pages/ServicesPage';
import { PortfolioPage } from './pages/PortfolioPage';
import { TestimonialsPage } from './pages/TestimonialsPage';
import { ArticlesPage } from './pages/ArticlesPage';
import { EventsPage } from './pages/EventsPage';
import { ContactPage } from './pages/ContactPage';
import { FeedbackPage } from './pages/FeedbackPage';
import { AdminLogin } from './pages/admin/AdminLogin';
import { AdminDashboard } from './pages/admin/AdminDashboard';
import { AdminPortfolio } from './pages/admin/AdminPortfolio';
import { AdminTestimonials } from './pages/admin/AdminTestimonials';
import { AdminArticles } from './pages/admin/AdminArticles';
import { AdminEvents } from './pages/admin/AdminEvents';
import { AdminFeedback } from './pages/admin/AdminFeedback';
import { AdminContacts } from './pages/admin/AdminContacts';
import { AdminUsers } from './pages/admin/AdminUsers';
import { AdminSettings } from './pages/admin/AdminSettings';
import { AdminServices } from './pages/admin/AdminServices';
import { AdminProfile } from './pages/admin/AdminProfile';
import { Chatbot } from './components/ui/Chatbot';
import { ProtectedRoute } from './components/auth/ProtectedRoute';
import { AuthProvider } from './context/AuthContext';

function App() {
  // Check if this is admin route based on hostname or path
  const isAdminRoute = window.location.hostname.startsWith('admin.') || 
                      window.location.pathname.startsWith('/admin');

  if (isAdminRoute) {
    return (
      <AuthProvider>
        <Router future={{
          v7_startTransition: true,
          v7_relativeSplatPath: true
        }}>
          <div className="min-h-screen bg-dark">
            <Routes>
              <Route path="/admin/login" element={<AdminLogin />} />
              <Route path="/login" element={<AdminLogin />} />
              <Route path="/admin/dashboard" element={
                <ProtectedRoute allowedRoles={['superadmin', 'admin', 'editor']}>
                  <AdminDashboard />
                </ProtectedRoute>
              } />
              <Route path="/admin" element={
                <ProtectedRoute allowedRoles={['superadmin', 'admin', 'editor']}>
                  <AdminDashboard />
                </ProtectedRoute>
              } />
              <Route path="/" element={
                <ProtectedRoute allowedRoles={['superadmin', 'admin', 'editor']}>
                  <AdminDashboard />
                </ProtectedRoute>
              } />
              <Route path="/admin/portfolio" element={
                <ProtectedRoute allowedRoles={['superadmin', 'admin', 'editor']}>
                  <AdminPortfolio />
                </ProtectedRoute>
              } />
              <Route path="/admin/testimonials" element={
                <ProtectedRoute allowedRoles={['superadmin', 'admin', 'editor']}>
                  <AdminTestimonials />
                </ProtectedRoute>
              } />
              <Route path="/admin/articles" element={
                <ProtectedRoute allowedRoles={['superadmin', 'admin', 'editor']}>
                  <AdminArticles />
                </ProtectedRoute>
              } />
              <Route path="/admin/events" element={
                <ProtectedRoute allowedRoles={['superadmin', 'admin', 'editor']}>
                  <AdminEvents />
                </ProtectedRoute>
              } />
              <Route path="/admin/feedback" element={
                <ProtectedRoute allowedRoles={['superadmin', 'admin', 'editor']}>
                  <AdminFeedback />
                </ProtectedRoute>
              } />
              <Route path="/admin/contacts" element={
                <ProtectedRoute allowedRoles={['superadmin', 'admin', 'editor']}>
                  <AdminContacts />
                </ProtectedRoute>
              } />
              <Route path="/admin/users" element={
                <ProtectedRoute allowedRoles={['superadmin', 'admin', 'editor']}>
                  <AdminUsers />
                </ProtectedRoute>
              } />
              <Route path="/admin/settings" element={
                <ProtectedRoute allowedRoles={['superadmin', 'admin', 'editor']}>
                  <AdminSettings />
                </ProtectedRoute>
              } />
              <Route path="/admin/services" element={
                <ProtectedRoute allowedRoles={['superadmin', 'admin', 'editor']}>
                  <AdminServices />
                </ProtectedRoute>
              } />
              <Route path="/admin/profile" element={
                <ProtectedRoute allowedRoles={['superadmin', 'admin', 'editor']}>
                  <AdminProfile />
                </ProtectedRoute>
              } />
            </Routes>
          </div>
        </Router>
      </AuthProvider>
    );
  }

  return (
    <Router future={{
      v7_startTransition: true,
      v7_relativeSplatPath: true
    }}>
      <div className="min-h-screen bg-dark text-white">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/portfolio" element={<PortfolioPage />} />
            <Route path="/testimonials" element={<TestimonialsPage />} />
            <Route path="/articles" element={<ArticlesPage />} />
            <Route path="/events" element={<EventsPage />} />
            <Route path="/feedback" element={<FeedbackPage />} />
            <Route path="/contact" element={<ContactPage />} />
          </Routes>
        </main>
        <Footer />
        <Chatbot />
      </div>
    </Router>
  );
}

export default App;