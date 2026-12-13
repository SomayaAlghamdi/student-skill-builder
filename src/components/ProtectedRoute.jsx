// Wait for session verification before allowing protected routes.
import React from 'react';
import { Navigate } from 'react-router-dom';
export default function ProtectedRoute({ user, loading, children }) {
    return loading ? <p role="status">Checking session…</p> : user ? children : <Navigate to="/login" replace />;
}
