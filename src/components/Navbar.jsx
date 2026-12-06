import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Icon from './Icon';
import Logo from './Logo'; 

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { user, logout } = useAuth();
  const { pathname } = useLocation();

  // পেজ পরিবর্তন হলে মোবাইল মেনু বন্ধ হয়ে যাবে
  useEffect(() => { setOpen(false); }, [pathname]);

  const links = [
    { to: '/', label: 'হোম' },
    { to: '/about', label: 'আমাদের সম্পর্কে' },
    { to: '/activities', label: 'কার্যক্রম' },
    { to: '/gallery', label: 'গ্যালারি' },
    { to: '/membership', label: 'সদস্যপদ' },
    { to: '/contact', label: 'যোগাযোগ' },
  ];

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        
        {/* লোগো এবং ব্র্যান্ড নাম */}
        <Link to="/" className="nav-brand" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div className="nav-logo-wrapper">
            {/* এখানে সাইজ 40 করা হয়েছে যাতে 50px বক্সের ভেতরে পারফেক্টলি ফিট করে */}
            <Logo size={40} />
          </div>
          <span style={{ 
            fontSize: '1.2rem', 
            fontWeight: 800, 
            color: 'var(--primary-dark)', 
            whiteSpace: 'nowrap'
          }}>
            আবিদর পাড়া হিলফুল ফুজুল
          </span>
        </Link>
        
        {/* মোবাইল টগল বাটন (যদিও index.css-এ মোবাইলে হাইড করা আছে, তবুও সেফটির জন্য) */}
        <button className="nav-toggle" onClick={() => setOpen(!open)} aria-label="Toggle Menu">
          <Icon name={open ? 'x' : 'menu'} size={26} />
        </button>
        
        {/* নেভিগেশন লিংকসমূহ */}
        <ul className={`nav-links ${open ? 'open' : ''}`}>
          {links.map(l => (
            <li key={l.to}>
              <Link to={l.to} className={pathname === l.to ? 'active' : ''}>{l.label}</Link>
            </li>
          ))}
          
          {/* ইউজার লগইন থাকলে */}
          {user ? (
            <>
              <li>
                <Link to={user.role === 'admin' ? '/admin' : '/member'} className="icon-inline">
                  <span className="nav-avatar">
                    {/* user.name যাতে ক্র্যাশ না করে সেজন্য সেফটি চেক */}
                    {user.name ? user.name.charAt(0).toUpperCase() : 'U'}
                  </span>
                  {user.name ? user.name.split(' ')[0] : 'প্রোফাইল'}
                </Link>
              </li>
              <li>
                <button onClick={logout} className="icon-inline" style={{ color: '#dc2626' }}>
                  <Icon name="log-out" size={16} /> লগআউট
                </button>
              </li>
            </>
          ) : (
            <li>
              <Link to="/login" className="btn btn-primary btn-sm icon-inline" style={{ borderRadius: '50px', padding: '8px 20px' }}>
                <Icon name="log-in" size={16} /> লগইন
              </Link>
            </li>
          )}
        </ul>
      </div>
    </nav>
  );
}