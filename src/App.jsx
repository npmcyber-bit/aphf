import { lazy, Suspense } from 'react';
import { Routes, Route, Link, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ProtectedRoute from './components/ProtectedRoute';
import Icon from './components/Icon';

// ==========================================
// Lazy Loading All Pages (Performance Optimization)
// ==========================================
const Home = lazy(() => import('./pages/Home'));
const About = lazy(() => import('./pages/About'));
const Activities = lazy(() => import('./pages/Activities'));
const Gallery = lazy(() => import('./pages/Gallery'));
const Membership = lazy(() => import('./pages/Membership'));
const Contact = lazy(() => import('./pages/Contact'));
const Login = lazy(() => import('./pages/Login'));
const MemberDashboard = lazy(() => import('./pages/MemberDashboard'));
const AdminDashboard = lazy(() => import('./pages/AdminDashboard'));

// ==========================================
// Loading Fallback (App-like Spinner)
// ==========================================
const PageLoader = () => (
  <div style={{
    display: 'flex', flexDirection: 'column', alignItems: 'center', 
    justifyContent: 'center', minHeight: '60vh', background: 'transparent'
  }}>
    <div style={{
      width: '40px', height: '40px', border: '4px solid #E2E8F0',
      borderTopColor: '#0F3D2E', borderRadius: '50%', animation: 'spin 1s linear infinite'
    }} />
    <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    <p style={{ marginTop: '15px', color: '#64748B', fontWeight: '600', fontSize: '0.9rem' }}>লোড হচ্ছে...</p>
  </div>
);

// ==========================================
// Global Mobile Bottom Navigation
// ==========================================
function MobileBottomNav() {
  const location = useLocation();
  
  // এই পেজগুলোতে বটম নেভিগেশন দেখানো হবে না
  const hideNavRoutes = ['/login', '/membership', '/member', '/admin'];
  if (hideNavRoutes.includes(location.pathname)) return null;

  const navItems = [
    { path: '/', icon: 'home', label: 'হোম' },
    { path: '/activities', icon: 'calendar', label: 'ইভেন্ট' },
    { path: '/gallery', icon: 'image', label: 'গ্যালারি' },
    { path: '/about', icon: 'users', label: 'আমাদের' },
    { path: '/login', icon: 'user', label: 'প্রোফাইল' },
  ];

  return (
    <nav className="global-bottom-nav">
      {navItems.map((item) => {
        const isActive = location.pathname === item.path;
        return (
          <Link key={item.path} to={item.path} className={`nav-item ${isActive ? 'active' : ''}`}>
            <Icon name={item.icon} size={22} strokeWidth={isActive ? 2.5 : 2} />
            <span>{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}

// ==========================================
// Main App Component
// ==========================================
export default function App() {
  return (
    <div className="app-container">
      <Navbar />
      
      <main>
        {/* Suspense Added to catch lazy loaded components */}
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/activities" element={<Activities />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/membership" element={<Membership />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/login" element={<Login />} />
            
            <Route path="/member" element={
              <ProtectedRoute role="member"><MemberDashboard /></ProtectedRoute>
            } />
            <Route path="/admin" element={
              <ProtectedRoute role="admin"><AdminDashboard /></ProtectedRoute>
            } />
            
            {/* 404 Page */}
            <Route path="*" element={
              <div className="app-404-wrapper">
                <div className="app-404-card">
                  <div className="app-404-icon">
                    <Icon name="map-pin" size={48} color="#D4AF37" />
                  </div>
                  <h1>404</h1>
                  <h2>পেজটি পাওয়া যায়নি!</h2>
                  <p>আপনি যে পেজটি খুঁজছেন সেটি সরিয়ে ফেলা হয়েছে অথবা কখনোই ছিল না।</p>
                  <Link to="/" className="app-404-btn">
                    <Icon name="home" size={18} /> হোমে ফিরুন
                  </Link>
                </div>
              </div>
            } />
          </Routes>
        </Suspense>
      </main>

      <Footer />
      
      {/* Global Mobile Bottom Navigation */}
      <MobileBottomNav />

      {/* CSS for Global Bottom Nav & 404 Page */}
      <style>{`
        /* মোবাইলে গ্লোবাল বটম নেভিগেশন বার */
        .global-bottom-nav {
          display: none;
        }

        @media (max-width: 768px) {
          .global-bottom-nav {
            display: flex;
            position: fixed;
            bottom: 0;
            left: 0;
            right: 0;
            max-width: 600px;
            margin: 0 auto;
            background: rgba(255, 255, 255, 0.95);
            backdrop-filter: blur(10px);
            -webkit-backdrop-filter: blur(10px);
            border-top: 1px solid #E2E8F0;
            justify-content: space-around;
            align-items: center;
            padding: 8px 0 calc(8px + env(safe-area-inset-bottom));
            z-index: 1000;
            box-shadow: 0 -5px 20px rgba(0,0,0,0.05);
          }

          .global-bottom-nav .nav-item {
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 4px;
            color: #94A3B8;
            text-decoration: none;
            font-size: 0.7rem;
            font-weight: 600;
            transition: all 0.2s;
            padding: 5px 10px;
            border-radius: 12px;
            -webkit-tap-highlight-color: transparent;
          }

          .global-bottom-nav .nav-item.active {
            color: #0F3D2E; /* Deep Green */
          }

          .global-bottom-nav .nav-item.active svg {
            color: #D4AF37; /* Gold */
            transform: translateY(-2px);
          }

          /* পেজের কন্টেন্ট যাতে নিচের নেভবারের নিচে না ঢাকে */
          main { padding-bottom: 80px; }
        }

        /* ==== 404 Page Styling ==== */
        .app-404-wrapper {
          display: flex;
          align-items: center;
          justify-content: center;
          min-height: 80vh;
          padding: 20px;
          background: var(--bg, #F4F9F4);
        }

        .app-404-card {
          background: #ffffff;
          padding: 40px 30px;
          border-radius: 24px;
          text-align: center;
          box-shadow: 0 10px 30px rgba(0,0,0,0.05);
          border-top: 5px solid #0F3D2E;
          max-width: 400px;
          width: 100%;
        }

        .app-404-icon {
          width: 80px;
          height: 80px;
          background: #F4F9F4;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 20px;
          box-shadow: 0 4px 15px rgba(15, 61, 46, 0.1);
        }

        .app-404-card h1 {
          font-size: 4rem;
          font-weight: 900;
          color: #0F3D2E;
          line-height: 1;
          margin-bottom: 10px;
        }

        .app-404-card h2 {
          font-size: 1.4rem;
          color: #1E293B;
          margin-bottom: 12px;
        }

        .app-404-card p {
          color: #64748B;
          font-size: 0.95rem;
          line-height: 1.6;
          margin-bottom: 25px;
        }

        .app-404-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          background: #0F3D2E;
          color: white;
          padding: 14px 24px;
          border-radius: 12px;
          font-weight: 700;
          text-decoration: none;
          transition: all 0.2s;
          width: 100%;
          box-shadow: 0 6px 15px rgba(15, 61, 46, 0.3);
        }

        .app-404-btn:active {
          transform: scale(0.97);
        }
      `}</style>
    </div>
  );
}