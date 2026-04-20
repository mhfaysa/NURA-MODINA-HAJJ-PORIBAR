import { Routes, Route, Navigate } from 'react-router-dom'
import PublicLayout from './components/PublicLayout'
import AdminLayout from './admin/AdminLayout'
import AdminLogin from './admin/AdminLogin'
import ProtectedRoute from './admin/ProtectedRoute'

// Public Pages
import Home from './pages/Home'
import About from './pages/About'
import Packages from './pages/Packages'
import Services from './pages/Services'
import Gallery from './pages/Gallery'
import Testimonials from './pages/Testimonials'
import Contact from './pages/Contact'

// Admin Pages
import Dashboard from './admin/Dashboard'
import ManageBookings from './admin/ManageBookings'
import ManagePackages from './admin/ManagePackages'
import ManageTestimonials from './admin/ManageTestimonials'
import ManageGallery from './admin/ManageGallery'
import ManageMessages from './admin/ManageMessages'
import AdminSettings from './admin/AdminSettings'

export default function App() {
  return (
    <Routes>
      {/* Public website */}
      <Route path="/" element={<PublicLayout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="packages" element={<Packages />} />
        <Route path="services" element={<Services />} />
        <Route path="gallery" element={<Gallery />} />
        <Route path="testimonials" element={<Testimonials />} />
        <Route path="contact" element={<Contact />} />
      </Route>

      {/* Admin login */}
      <Route path="/admin/login" element={<AdminLogin />} />

      {/* Admin panel — protected */}
      <Route path="/admin" element={
        <ProtectedRoute>
          <AdminLayout />
        </ProtectedRoute>
      }>
        <Route index element={<Navigate to="/admin/dashboard" replace />} />
        <Route path="dashboard"    element={<Dashboard />} />
        <Route path="bookings"     element={<ManageBookings />} />
        <Route path="packages"     element={<ManagePackages />} />
        <Route path="testimonials" element={<ManageTestimonials />} />
        <Route path="gallery"      element={<ManageGallery />} />
        <Route path="messages"     element={<ManageMessages />} />
        <Route path="settings"     element={<AdminSettings />} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
