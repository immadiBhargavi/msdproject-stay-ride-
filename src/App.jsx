import React from 'react'
import { Routes, Route } from 'react-router-dom'
import { Box } from '@mui/material'
import MinimalTest from './pages/MinimalTest'
import TestPage from './pages/TestPage'
import HomeSimple from './pages/HomeSimple'
import HomeEnhanced from './pages/HomeEnhanced'
import HomeAdvanced from './pages/HomeAdvanced'
import HotelDetails from './pages/HotelDetails'
import RideBooking from './pages/RideBooking'
import Login from './pages/Login'
import Register from './pages/Register'
import MyBookings from './pages/MyBookings'
import AdminDashboard from './pages/AdminDashboard'
import CarRental from './pages/CarRental'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import ProtectedRoute from './components/ProtectedRoute'

export default function App(){
  return (
    <Box sx={{ 
      minHeight: '100vh',
      bgcolor: 'background.default',
      display: 'flex',
      flexDirection: 'column'
    }}>
      <Navbar />
      <Box component="main" sx={{ flex: 1 }}>
        <Routes>
          <Route path="/minimal" element={<MinimalTest />} />
          <Route path="/test" element={<TestPage />} />
          <Route path="/home-simple" element={<HomeSimple />} />
          <Route path="/home-enhanced" element={<HomeEnhanced />} />
          <Route path="/" element={<HomeAdvanced />} />
          <Route path="/hotel/:id" element={<HotelDetails />} />
          <Route path="/ride" element={<RideBooking />} />
          <Route path="/cars" element={<CarRental />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/my-bookings" element={<ProtectedRoute><MyBookings /></ProtectedRoute>} />
          <Route path="/admin" element={<ProtectedRoute adminOnly={true}><AdminDashboard /></ProtectedRoute>} />
        </Routes>
      </Box>
      <Footer />
    </Box>
  )
}
