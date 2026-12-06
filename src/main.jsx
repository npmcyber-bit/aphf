import React, { Component } from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import { AuthProvider } from './context/AuthContext';
import { ToastProvider } from './components/Toast';
import './index.css';

// ==========================================
// Global Error Boundary (Fallback UI for crash)
// ==========================================
class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    // ভবিষ্যতে এখানে Sentry বা অন্য কোনো এরর ট্র্যাকিং সার্ভিসে পাঠানো যাবে
    console.error("App Crash Detected:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{
          display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
          minHeight: '100vh', padding: '20px', textAlign: 'center', 
          fontFamily: "'Hind Siliguri', sans-serif", background: '#F4F9F4'
        }}>
          <div style={{
            background: '#fff', padding: '40px 30px', borderRadius: '24px',
            boxShadow: '0 10px 30px rgba(0,0,0,0.05)', borderTop: '5px solid #0F3D2E', maxWidth: '400px'
          }}>
            <div style={{ fontSize: '3rem', marginBottom: '15px' }}>😵</div>
            <h1 style={{ color: '#0F3D2E', marginBottom: '10px', fontSize: '1.4rem' }}>উফ! কিছু একটা সমস্যা হয়েছে</h1>
            <p style={{ color: '#64748B', fontSize: '0.95rem', marginBottom: '20px', lineHeight: 1.6 }}>
              অ্যাপে একটি অপ্রত্যাশিত ত্রুটি ঘটেছে। অনুগ্রহ করে পেজটি রিফ্রেশ করুন।
            </p>
            <button 
              onClick={() => window.location.reload()}
              style={{
                background: '#0F3D2E', color: '#fff', border: 'none', padding: '12px 24px',
                borderRadius: '12px', fontWeight: '700', fontSize: '1rem', cursor: 'pointer', width: '100%'
              }}
            >
              🔄 রিফ্রেশ করুন
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

// ==========================================
// Loading Fallback (for future lazy loading)
// ==========================================
const LoadingScreen = () => (
  <div style={{
    display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
    minHeight: '100vh', background: '#F4F9F4', fontFamily: "'Hind Siliguri', sans-serif"
  }}>
    <div style={{
      width: '50px', height: '50px', border: '4px solid #E2E8F0',
      borderTopColor: '#0F3D2E', borderRadius: '50%', animation: 'spin 1s linear infinite'
    }} />
    <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    <p style={{ marginTop: '15px', color: '#64748B', fontWeight: '600' }}>লোড হচ্ছে...</p>
  </div>
);

// ==========================================
// Main Render
// ==========================================
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ErrorBoundary>
      <BrowserRouter>
        <AuthProvider>
          <ToastProvider>
            <React.Suspense fallback={<LoadingScreen />}>
              <App />
            </React.Suspense>
          </ToastProvider>
        </AuthProvider>
      </BrowserRouter>
    </ErrorBoundary>
  </React.StrictMode>
);