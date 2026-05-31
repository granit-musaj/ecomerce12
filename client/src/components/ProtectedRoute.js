import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { PageLoader } from './LoadingSkeleton';

export function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();

  if (loading) return <PageLoader text="Checking session..." />;
  if (!user) return <Navigate to="/login" />;

  return children;
}
