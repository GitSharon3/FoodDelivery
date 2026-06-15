import { BrowserRouter as Router } from 'react-router-dom'
import AppRoutes from './routes/AppRoutes'
import './App.css'

/**
 * App Component
 * 
 * Main application wrapper that sets up:
 * - Browser Router for client-side routing
 * - Routes configuration from AppRoutes
 */
function App() {
  return (
    <Router>
      {/* All application routes are managed through AppRoutes component */}
      <AppRoutes />
    </Router>
  )
}

export default App
