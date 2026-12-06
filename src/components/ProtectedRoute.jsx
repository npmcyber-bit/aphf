import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function ProtectedRoute({ role, children }) {
  const { user, loading } = useAuth();
  const location = useLocation();

  // 1. ডাটা লোড হওয়ার সময় সুন্দর স্পিনার দেখাবে
  if (loading) {
    return (
      <div style={{
        display: 'flex', flexDirection: 'column', alignItems: 'center',
        justifyContent: 'center', minHeight: '60vh', background: 'transparent'
      }}>
        <div style={{
          width: '40px', height: '40px', border: '4px solid #E2E8F0',
          borderTopColor: '#0F3D2E', borderRadius: '50%', animation: 'spin 1s linear infinite'
        }} />
        <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
        <p style={{ marginTop: '15px', color: '#64748B', fontWeight: '600', fontSize: '0.9rem' }}>
          যাচাই করা হচ্ছে...
        </p>
      </div>
    );
  }

  // 2. ইউজার লগইন না থাকলে লগইন পেজে পাঠাবে
  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // 3. রোল মিসম্যাচ হলে (যেমন: মেম্বার অ্যাডমিন পেজে ঢুকতে চাইলে)
  if (role && user.role !== role) {
    // অ্যাডমিন হলে তাকে অ্যাডমিন ড্যাশবোর্ডে, না হয় মেম্বার ড্যাশবোর্ডে পাঠাবে
    const fallbackPath = user.role === 'admin' ? '/admin' : '/member';
    return <Navigate to={fallbackPath} replace />;
  }

  // 4. সব ঠিক থাকলে চিলড্রেন (পেজ) রেন্ডার করবে
  return children;
}