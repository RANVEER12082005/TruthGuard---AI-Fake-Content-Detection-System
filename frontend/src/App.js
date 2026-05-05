import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import { Toaster } from 'react-hot-toast';

import SignIn from './pages/auth/SignIn';
import SignUp from './pages/auth/SignUp';
import Dashboard from './pages/dashboard/Dashboard';
import FakeNews from './pages/fakenews/FakeNews';
import FakeEmail from './pages/fakeemail/FakeEmail';
import FakeMessage from './pages/fakemessage/FakeMessage';
import Other from './pages/other/Other';

const PrivateRoute = ({ children }) => {
  const { user, loading } = useAuth();
  if (loading) {
    return (
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '100vh',
        background: '#0a0a0f',
        color: '#f0f0f5',
        fontSize: '1rem'
      }}>
        Loading...
      </div>
    );
  }
  return user ? children : <Navigate to="/signin" replace />;
};

const PublicRoute = ({ children }) => {
  const { user, loading } = useAuth();
  if (loading) {
    return (
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '100vh',
        background: '#0a0a0f',
        color: '#f0f0f5',
        fontSize: '1rem'
      }}>
        Loading...
      </div>
    );
  }
  return !user ? children : <Navigate to="/dashboard" replace />;
};

function App() {
  return (
    <Router>
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: '#16161f',
            color: '#f0f0f5',
            border: '1px solid #2a2a3a',
          },
        }}
      />
      <Routes>
        <Route path="/" element={<Navigate to="/signin" replace />} />
        <Route path="/signin" element={<PublicRoute><SignIn /></PublicRoute>} />
        <Route path="/signup" element={<PublicRoute><SignUp /></PublicRoute>} />
        <Route path="/dashboard" element={<PrivateRoute><Dashboard /></PrivateRoute>} />
        <Route path="/fake-news" element={<PrivateRoute><FakeNews /></PrivateRoute>} />
        <Route path="/fake-email" element={<PrivateRoute><FakeEmail /></PrivateRoute>} />
        <Route path="/fake-message" element={<PrivateRoute><FakeMessage /></PrivateRoute>} />
        <Route path="/other" element={<PrivateRoute><Other /></PrivateRoute>} />
      </Routes>
    </Router>
  );
}

export default App;