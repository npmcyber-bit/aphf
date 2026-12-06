import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api';
import Icon from '../components/Icon';
import Skeleton from '../components/Skeleton';

export default function About() {
  const [committee, setCommittee] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.getCommittee()
      .then(setCommittee)
      .catch((err) => console.error("Failed to load committee", err))
      .finally(() => setLoading(false));
  }, []);

  // কমিটির সদস্যদের আলাদা করা (লিডার এবং মেম্বার)
  const isLeader = (role) => {
    if (!role) return false;
    return role.includes('সভাপতি') || role.includes('সম্পাদক');
  };

  const leaders = committee.filter(c => isLeader(c.role));
  const members = committee.filter(c => !isLeader(c.role));

  return (
    <>
      <style>{`
        /* ==========================================
           📱 APP-LIKE MOBILE FIRST CSS (ABOUT PAGE)
           ========================================== */
        :root {
          --app-green: #0F3D2E; 
          --app-gold: #D4AF37;  
          --app-bg: #F4F9F4;    
        }

        /* Hide global navbar & footer on mobile for app-like feel */
        @media (max-width: 768px) {
          .navbar, footer { display: none !important; }
          .app-container { padding-top: 0 !important; padding-bottom: 70px; }
          body { background: var(--app-bg); }
        }

        .app-about-wrapper {
          max-width: 600px; margin: 0 auto; background: var(--app-bg);
          min-height: 100vh; position: relative; font-family: 'Hind Siliguri', sans-serif;
        }

        /* Top App Bar */
        .app-top-bar {
          position: sticky; top: 0; z-index: 100;
          background: rgba(15, 61, 46, 0.95); backdrop-filter: blur(10px);
          color: white; padding: 15px 20px; display: flex; align-items: center; justify-content: space-between;
          border-bottom: 2px solid var(--app-gold);
        }
        .app-top-bar .back-btn { 
          color: white; text-decoration: none; display: flex; align-items: center; 
          gap: 5px; font-weight: 600; font-size: 0.95rem; 
        }
        .app-top-bar .page-title { font-size: 1.1rem; font-weight: 700; margin: 0; }

        /* Hero Section */
        .app-about-hero {
          text-align: center; padding: 30px 20px 20px; position: relative; z-index: 1;
        }
        .app-logo-wrapper {
          display: inline-block; background: #fff; border-radius: 50%; padding: 8px;
          box-shadow: 0 10px 25px rgba(15, 61, 46, 0.15); border: 3px solid var(--app-gold);
          margin-bottom: 15px; animation: floatLogo 4s ease-in-out infinite;
        }
        .app-logo-wrapper img { width: 90px; height: 90px; object-fit: contain; border-radius: 50%; }
        
        .app-about-hero h1 {
          font-size: 1.8rem; font-weight: 900; color: var(--app-green);
          margin-bottom: 8px; letter-spacing: -0.5px;
        }
        .app-about-hero .badge {
          display: inline-flex; align-items: center; gap: 6px; padding: 6px 16px;
          background: rgba(212, 175, 55, 0.15); border: 1px solid rgba(212, 175, 55, 0.4);
          border-radius: 99px; color: #92400E; font-size: 0.8rem; font-weight: 700;
        }

        /* Content Cards */
        .app-about-card {
          background: #fff; border-radius: 20px; padding: 20px;
          margin: 0 20px 20px; box-shadow: 0 5px 15px rgba(0,0,0,0.04);
          border-top: 4px solid var(--app-green);
          animation: fadeUp 0.6s ease-out;
        }
        .app-card-title {
          display: flex; align-items: center; gap: 10px; color: var(--app-green);
          font-size: 1.2rem; font-weight: 800; margin-bottom: 15px;
          border-bottom: 2px dashed #E2E8F0; padding-bottom: 10px;
        }
        .app-text {
          font-size: 0.95rem; line-height: 1.7; color: #475569; text-align: justify;
        }
        
        /* Vision & Mission */
        .app-vm-grid { display: grid; grid-template-columns: 1fr; gap: 12px; margin-top: 20px; }
        .app-vm-box {
          background: #F8FAFC; border-left: 4px solid var(--app-gold);
          border-radius: 12px; padding: 15px; transition: all 0.3s;
        }
        .app-vm-box h4 { display: flex; align-items: center; gap: 8px; color: var(--app-green); margin-bottom: 8px; font-size: 1.05rem; }
        .app-vm-box p { color: #64748B; font-size: 0.9rem; line-height: 1.5; margin: 0; }

        /* Section Headings */
        .app-section-heading { text-align: center; margin: 30px 20px 20px; }
        .app-section-heading h2 { font-size: 1.4rem; font-weight: 800; color: var(--app-green); margin-bottom: 4px; }
        .app-section-heading p { color: #64748B; font-size: 0.9rem; }

        /* VIP Leaders (App Style) */
        .app-leader-grid { display: flex; flex-direction: column; gap: 15px; padding: 0 20px; margin-bottom: 30px; }
        .app-leader-card {
          background: linear-gradient(145deg, #ffffff, #FFFDF5);
          border: 1.5px solid var(--app-gold); border-radius: 20px;
          padding: 25px 20px; text-align: center; position: relative;
          box-shadow: 0 10px 25px rgba(212, 175, 55, 0.15);
          animation: fadeUp 0.7s ease-out 0.1s both;
        }
        .app-crown-icon { position: absolute; top: 15px; right: 15px; color: var(--app-gold); transform: rotate(15deg); }
        
        .app-leader-avatar-wrapper { position: relative; width: 90px; height: 90px; margin: 0 auto 15px; }
        .app-leader-avatar {
          width: 100%; height: 100%; border-radius: 50%;
          background: linear-gradient(135deg, var(--app-green), #1A5B46);
          color: #fff; display: grid; place-items: center; font-size: 2.2rem; font-weight: 800;
          border: 3px solid var(--app-gold); box-shadow: 0 10px 20px rgba(15, 61, 46, 0.2);
        }
        .app-leader-badge {
          position: absolute; bottom: -10px; left: 50%; transform: translateX(-50%);
          background: var(--app-gold); color: var(--app-green);
          padding: 4px 14px; border-radius: 99px; font-size: 0.75rem; font-weight: 800;
          white-space: nowrap; box-shadow: 0 4px 10px rgba(212, 175, 55, 0.4);
        }
        .app-leader-card h3 { font-size: 1.2rem; font-weight: 800; color: var(--app-green); margin-bottom: 4px; margin-top: 10px; }
        .app-leader-card .designation { color: #64748B; font-weight: 600; font-size: 0.85rem; }

        /* General Members (App Grid) */
        .app-member-grid {
          display: grid; grid-template-columns: repeat(2, 1fr); gap: 15px; padding: 0 20px;
          animation: fadeUp 0.8s ease-out 0.2s both;
        }
        .app-member-card {
          background: #fff; border-radius: 16px; padding: 20px 15px; text-align: center;
          box-shadow: 0 4px 12px rgba(0,0,0,0.04); border: 1px solid #F1F5F9;
          transition: transform 0.2s;
        }
        .app-member-card:active { transform: scale(0.98); }
        .app-member-avatar {
          width: 60px; height: 60px; border-radius: 50%; margin: 0 auto 12px;
          background: #E8F5E9; color: var(--app-green); display: grid; place-items: center;
          font-size: 1.3rem; font-weight: 800; border: 2px solid rgba(15, 61, 46, 0.1);
        }
        .app-member-card h4 { font-size: 1rem; font-weight: 700; color: #1E293B; margin-bottom: 4px; }
        .app-member-card .role { color: var(--app-gold); font-weight: 700; font-size: 0.75rem; text-transform: uppercase; }

        /* Animations */
        @keyframes fadeUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes floatLogo { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-8px); } }

        /* Larger Screens Adjustments */
        @media (min-width: 500px) {
          .app-vm-grid { grid-template-columns: 1fr 1fr; }
          .app-leader-grid { display: grid; grid-template-columns: 1fr 1fr; }
        }
        @media (min-width: 769px) {
          .app-about-wrapper { margin: 20px auto; border-radius: 30px; box-shadow: 0 20px 50px rgba(0,0,0,0.1); overflow: hidden; }
          .app-top-bar { display: none; } /* Desktop hide top bar */
          .app-about-hero { padding-top: 40px; }
        }
      `}</style>

      <div className="app-about-wrapper">
        {/* Top App Bar (Mobile Only) */}
        <div className="app-top-bar">
          <Link to="/" className="back-btn">
            <Icon name="chevron-left" size={22} /> ফিরে যান
          </Link>
          <h1 className="page-title">আমাদের সম্পর্কে</h1>
          <div style={{ width: 24 }}></div> {/* Spacer for centering */}
        </div>

        {/* 1. Hero Section */}
        <div className="app-about-hero">
          <div className="app-logo-wrapper">
            {/* আপনার লোগো */}
            <img src="/logo.png" alt="Logo" onError={(e) => { e.target.src = 'https://res.cloudinary.com/vqcb8cvu/image/upload/f_auto,q_auto/hilful-fujul-logo'; }} />
          </div>
          <h1>আমাদের সম্পর্কে</h1>
          <div className="badge">
            <Icon name="sparkles" size={14} /> আবিদর পাড়া হিলফুল ফুজুল
          </div>
        </div>

        {/* 2. History & Mission */}
        <div className="app-about-card">
          <h3 className="app-card-title">
            <Icon name="book-open" size={24} color="var(--app-green)" /> ইতিহাস ও লক্ষ্য
          </h3>
          <p className="app-text">
            আবিদর পাড়া হিলফুল ফুজুল একটি অরাজনৈতিক, সমাজসেবামূলক ও শিক্ষামূলক সংগঠন। শিশু-কিশোরদের নৈতিক ও মানসিক বিকাশ, সমাজসেবা, ক্রীড়া এবং শিক্ষামূলক কার্যক্রমের মাধ্যমে একটি সুস্থ ও আলোকিত সমাজ গঠন আমাদের মূল লক্ষ্য। আমরা বিশ্বাস করি, আজকের শিশু-কিশোররাই আগামী দিনের সুনাগরিক।
          </p>
          
          <div className="app-vm-grid">
            <div className="app-vm-box">
              <h4><Icon name="target" size={20} color="var(--app-gold)" /> ভিশন</h4>
              <p>আগামী প্রজন্মকে নৈতিকতা, দেশপ্রেম ও মানবিক মূল্যবোধে উদ্বুদ্ধ করে একটি আলোকিত বাংলাদেশ গড়ে তোলা।</p>
            </div>
            <div className="app-vm-box">
              <h4><Icon name="shield" size={20} color="var(--app-gold)" /> মিশন</h4>
              <p>সমাজসেবা, শিক্ষা ও ক্রীড়ার মাধ্যমে শিশু-কিশোরদের সর্বাঙ্গীণ বিকাশ নিশ্চিত করা এবং সুবিধাবঞ্চিতদের পাশে দাঁড়ানো।</p>
            </div>
          </div>
        </div>

        {/* 3. VIP Leaders Section */}
        {loading ? (
          <div style={{ padding: '0 20px' }}>
            <Skeleton variant="card" />
          </div>
        ) : leaders.length > 0 && (
          <>
            <div className="app-section-heading">
              <h2>নেতৃত্ববৃন্দ</h2>
              <p>সংগঠনের মূল চালিকাশক্তি</p>
            </div>
            <div className="app-leader-grid">
              {leaders.map((c, i) => (
                <div className="app-leader-card" key={c._id || i}>
                  <div className="app-crown-icon"><Icon name="star" size={24} /></div>
                  <div className="app-leader-avatar-wrapper">
                    <div className="app-leader-avatar">{c.name ? c.name.charAt(0) : '?'}</div>
                    <div className="app-leader-badge">👑 {c.role || 'পদবি নেই'}</div>
                  </div>
                  <h3>{c.name || 'নাম নেই'}</h3>
                  <div className="designation">কার্যনির্বাহী কমিটি</div>
                </div>
              ))}
            </div>
          </>
        )}

        {/* 4. General Members Section */}
        {!loading && members.length > 0 && (
          <>
            <div className="app-section-heading">
              <h2>কার্যনির্বাহী সদস্য</h2>
              <p>যারা নিঃস্বার্থভাবে কাজ করে যাচ্ছেন</p>
            </div>
            <div className="app-member-grid">
              {members.map((c, i) => (
                <div className="app-member-card" key={c._id || i}>
                  <div className="app-member-avatar">{c.name ? c.name.charAt(0) : '?'}</div>
                  <h4>{c.name || 'নাম নেই'}</h4>
                  <div className="role">{c.role || 'সদস্য'}</div>
                </div>
              ))}
            </div>
          </>
        )}

        {/* Empty State Fallback */}
        {!loading && committee.length === 0 && (
          <div className="app-about-card" style={{ textAlign: 'center', color: '#64748B' }}>
            <Icon name="info" size={32} style={{ marginBottom: '10px', color: 'var(--app-gold)' }} />
            <p style={{ margin: 0 }}>শীঘ্রই কমিটি তথ্য যুক্ত হবে।</p>
          </div>
        )}

        <div style={{ height: '30px' }}></div>
      </div>
    </>
  );
}