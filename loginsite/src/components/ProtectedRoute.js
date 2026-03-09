import React from 'react';
import { Navigate } from 'react-router-dom';
import AuthService from '../services/AuthService';

function ProtectedRoute({ children }) {
  return AuthService.isLoggedIn() ? children : <Navigate to="/" />;
}

export default ProtectedRoute;
