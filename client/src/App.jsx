import { Navigate, Route, Routes } from 'react-router-dom'
import AppLayout from './components/AppLayout.jsx'
import RequireAuth from './components/RouteGuards.jsx'
import HomePage from './pages/HomePage.jsx'
import EventsPage from './pages/EventsPage.jsx'
import EventDetailPage from './pages/EventDetailPage.jsx'
import LoginPage from './pages/LoginPage.jsx'
import RegisterPage from './pages/RegisterPage.jsx'
import BookingsPage from './pages/BookingsPage.jsx'
import BookingDetailPage from './pages/BookingDetailPage.jsx'
import AdminDashboardPage from './pages/AdminDashboardPage.jsx'
import AdminEventsPage from './pages/AdminEventsPage.jsx'
import AdminBookingsPage from './pages/AdminBookingsPage.jsx'
import AdminBookingDetailPage from './pages/AdminBookingDetailPage.jsx'

import './index.css'
import './App.css'
import './pages.css'

export default function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        {/* Public: anyone can browse */}
        <Route path="/" element={<HomePage />} />
        <Route path="/events" element={<EventsPage />} />
        <Route path="/events/:id" element={<EventDetailPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />

        {/* Signed-in users */}
        <Route element={<RequireAuth />}>
          <Route path="/bookings" element={<BookingsPage />} />
          <Route path="/booking/:id" element={<BookingDetailPage />} />
        </Route>

        {/* Admins only */}
        <Route element={<RequireAuth admin />}>
          <Route path="/admin" element={<AdminDashboardPage />} />
          <Route path="/admin/events" element={<AdminEventsPage />} />
          <Route path="/admin/bookings" element={<AdminBookingsPage />} />
          <Route path="/admin/bookings/:id" element={<AdminBookingDetailPage />} />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}
