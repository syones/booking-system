import { BrowserRouter, Routes, Route, Link, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './AuthContext';
import HomePage from './HomePage';
import BookingPage from './BookingPage';
import AdminPage from './AdminPage';
import CustomerDashboard from './CustomerDashboard';
import Footer from './Footer';
import Login from './Login';
import Register from './Register';
import './App.css';

function Navbar() {
  const { user, logout } = useAuth();

  return (
    <nav className="navbar">
      <Link to="/">Home</Link>
      <Link to="/booking">Book Now</Link>
      {user && user.profile?.role === 'business_owner' && (
        <Link to="/admin-view">Admin</Link>
      )}
            {user && user.profile?.role === 'customer' && (
        <Link to="/my-appointments">My Appointments</Link>
      )}
      {user ? (
        <>
          <span className="navbar-user">Hi, {user.username}</span>
          <button className="navbar-logout" onClick={logout}>
            Logout
          </button>
        </>
      ) : (
        <>
          <Link to="/login">Login</Link>
          <Link to="/register">Sign Up</Link>
        </>
      )}
    </nav>
  );
}

function AppRoutes() {
  const { user, loading } = useAuth();

  if (loading) return null;

  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/booking" element={<BookingPage />} />
      <Route path="/login" element={user ? <Navigate to="/" /> : <Login />} />
      <Route path="/register" element={user ? <Navigate to="/" /> : <Register />} />
      <Route
        path="/admin-view"
        element={
          user && user.profile?.role === 'business_owner' ? (
            <AdminPage />
          ) : (
            <Navigate to="/" />
          )
        }
      />
            <Route
        path="/my-appointments"
        element={
          user && user.profile?.role === 'customer' ? (
            <CustomerDashboard />
          ) : (
            <Navigate to="/" />
          )
        }
      />
    </Routes>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <div className="page-wrapper">
          <Navbar />
          <div className="page-content">
            <AppRoutes />
          </div>
          <Footer />
        </div>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;