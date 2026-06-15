import { Routes, Route } from 'react-router-dom'
import CustomerLayout from '../layouts/customerLayout'

// Import Customer Pages
import Home from '../pages/customer/Home'
import Menu from '../pages/customer/Menu'
import Restaurant from '../pages/customer/Restaurant'
import Checkout from '../pages/customer/Checkout'
import Profile from '../pages/customer/Profile'
import AboutUs from '../pages/AboutUs'
import Login from '../pages/auth/Login'
import Register from '../pages/auth/Register'
import ProtectedRoute from './ProtectedRoutes.jsx'

/**
 * Routes:
 * - / : Home page - displays hero section and featured restaurants
 * - /menu : Menu page - browse all food items
 * - /restaurants : Restaurants page - view all available restaurants
 * - /about : About Us page - company information and mission
 * - /restaurant/:id : Individual restaurant details page
 * - /checkout : Cart checkout page
 * - /profile : User profile page
 */
function AppRoutes() {
  return (
    <Routes>
      {/* Customer Routes - wrapped with CustomerLayout (includes navbar, footer) */}
      <Route element={<CustomerLayout />}>
        {/* Home Route - Main landing page */}
        <Route path="/" element={<Home />} />

        {/* Menu Route - Browse all menu items */}
        <Route path="/menu" element={<Menu />} />

        {/* Restaurants Route - Display all restaurants */}
        <Route path="/restaurants" element={<Restaurant />} />

        {/* About Us Route - Company information page */}
        <Route path="/about" element={<AboutUs />} />

        {/* Auth Routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Protected customer routes */}
        <Route element={<ProtectedRoute />}>
          {/* Checkout Route - Cart and order checkout */}
          <Route path="/checkout" element={<Checkout />} />

          {/* Profile Route - User account profile page */}
          <Route path="/profile" element={<Profile />} />
        </Route>
      </Route>
    </Routes>
  )
}

export default AppRoutes
