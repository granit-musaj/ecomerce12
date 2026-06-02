import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { PageLoader } from './LoadingSkeleton';
import { sq } from '../constants/sq';

export function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();

  if (loading) return <PageLoader text={sq.auth.checkingSession} />;
  if (!user) return <Navigate to="/login" />;

  return children;
}
