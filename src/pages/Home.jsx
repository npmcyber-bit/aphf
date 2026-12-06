import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api } from '../api';
import { useToast } from '../components/Toast';
import Icon from '../components/Icon';
import Skeleton from '../components/Skeleton';

// ✅ Safe Date Formatter
const formatDate = (dateStr) => {
  try {
    const d = new Date(dateStr);
    if (isNaN(d.getTime())) return 'তারিখ নেই';
    return d.toLocaleDateString('bn-BD', { year: 'numeric', month: 'short', day: 'numeric' });
  } catch { return 'তারিখ নেই'; }
};

const formatNoticeDate = (dateStr) => {
  try {
    const d = new Date(dateStr);
    if (isNaN(d.getTime())) return '--';
    return d.toLocaleDateString('bn-BD', { day: '2-digit', month: 'short' });
  } catch { return '--'; }
};

export default function Home() {
  const [events, setEvents] = useState([]);
  const [gallery, setGallery] = useState([]);
  const [stats, setStats] = useState({ members: '...', events: '...', yearsRunning: '...', benefited: '...', divisions: '...' });
  const [reviews, setReviews] = useState([]);
  const [notices, setNotices] = useState([]);
  const [loading, setLoading] = useState(true);

  const [reviewForm, setReviewForm] = useState({ name: '', role: '', text: '' });
  const [reviewLoading, setReviewLoading] = useState(false);
  const toast = useToast();
  const navigate = useNavigate();

  useEffect(() => {
    Promise.allSettled([
      api.getEvents(), api.getGallery(), api.getStats(), api.getReviews(), api.getNotices()
    ])
      .then((results) => { 
        if (results[0].status === 'fulfilled' && Array.isArray(results[0].value)) setEvents(results[0].value);
        if (results[1].status === 'fulfilled' && Array.isArray(results[1].value)) setGallery(results[1].value);
        if (results[2].status === 'fulfilled' && results[2].value) {
          setStats(prev => ({ ...prev, ...results[2].value }));
        }
        if (results[3].status === 'fulfilled' && Array.isArray(results[3].value)) setReviews(results[3].value);
        if (results[4].status === 'fulfilled' && Array.isArray(results[4].value)) setNotices(results[4].value);
      })
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    setReviewLoading(true);
    try {
      const res = await api.submitReview(reviewForm);
      toast(res.message, 'success');
      setReviewForm({ name: '', role: '', text: '' });
    } catch (err) {
      toast('রিভিউ সাবমিট করতে সমস্যা হয়েছে', 'error');
    } finally {
      setReviewLoading(false);
    }
  };

  const pillars = [
    { icon: 'heart', title: 'সমাজসেবা', desc: 'সুবিধাবঞ্চিত শিশুদের ইফতার, ঈদ উপহার ও শীতবস্ত্র বিতরণ।', color: '#e11d48' },
    { icon: 'trophy', title: 'ক্রীড়া', desc: 'বার্ষিক ক্রিকেট ও ফুটবল টুর্নামেন্টের আয়োজন।', color: '#ea580c' },
    { icon: 'book-open', title: 'শিক্ষা', desc: 'সিরাত অলিম্পিয়াডসহ বিভিন্ন মেধা ও সৃজনশীল প্রতিযোগিতা।', color: '#2563eb' },
  ];

  return (
    <>
      <style>{`
        /* ==========================================
           📱 APP-LIKE MOBILE FIRST CSS
           ========================================== */
        :root {
          --app-green: #0F3D2E; /* লোগোর গাঢ় সবুজ */
          --app-gold: #D4AF37;  /* লোগোর সোনালী রঙ */
          --app-bg: #F4F9F4;    /* হালকা ব্যাকগ্রাউন্ড */
        }

        /* Hide global navbar & footer on mobile for app-like feel */
        @media (max-width: 768px) {
          .navbar, footer { display: none !important; }
          .app-container { padding-top: 0 !important; padding-bottom: 70px; }
          body { background: var(--app-bg); }
        }

        .app-home-wrapper {
          max-width: 600px; margin: 0 auto; background: var(--app-bg);
          min-height: 100vh; position: relative; font-family: 'Hind Siliguri', sans-serif;
        }

        /* Top App Bar */
        .app-top-bar {
          position: sticky; top: 0; z-index: 100;
          background: rgba(15, 61, 46, 0.95); backdrop-filter: blur(10px);
          color: white; padding: 12px 20px; display: flex; align-items: center; justify-content: space-between;
          border-bottom: 2px solid var(--app-gold);
        }
        .app-top-bar .brand-name { font-size: 1.1rem; font-weight: 700; display: flex; align-items: center; gap: 8px; }
        .app-top-bar img { width: 32px; height: 32px; border-radius: 50%; object-fit: cover; border: 1px solid var(--app-gold); }
        .app-top-bar .menu-btn { background: none; border: none; color: white; cursor: pointer; }

        /* Hero Section */
        .app-hero {
          background: linear-gradient(180deg, var(--app-green) 0%, #1A5B46 100%);
          padding: 40px 20px 60px; text-align: center; border-radius: 0 0 30px 30px;
          position: relative; overflow: hidden; color: white;
          box-shadow: 0 10px 30px rgba(15, 61, 46, 0.3);
        }
        .app-hero::before {
          content: ''; position: absolute; top: -50px; left: -50px; width: 150px; height: 150px;
          background: radial-gradient(circle, rgba(212, 175, 55, 0.2) 0%, transparent 70%);
          border-radius: 50%;
        }
        .app-logo-container {
          width: 120px; height: 120px; margin: 0 auto 20px; background: white;
          border-radius: 50%; padding: 5px; box-shadow: 0 10px 25px rgba(0,0,0,0.3);
          border: 3px solid var(--app-gold); position: relative; z-index: 1;
        }
        .app-logo-container img { width: 100%; height: 100%; object-fit: contain; border-radius: 50%; }
        
        .app-hero h1 { font-size: 1.8rem; font-weight: 800; margin-bottom: 10px; color: #fff; text-shadow: 0 2px 10px rgba(0,0,0,0.3); position: relative; z-index: 1; }
        .app-hero .tagline {
          font-size: 0.95rem; color: var(--app-gold); font-style: italic; font-weight: 600;
          margin-bottom: 20px; position: relative; z-index: 1;
        }
        .app-hero .cta-btns { display: flex; gap: 10px; justify-content: center; position: relative; z-index: 1; }
        .app-hero .btn {
          padding: 12px 24px; border-radius: 50px; font-weight: 700; font-size: 0.95rem;
          display: inline-flex; align-items: center; gap: 8px; text-decoration: none;
        }
        .app-btn-gold { background: var(--app-gold); color: #0F3D2E; box-shadow: 0 5px 15px rgba(212, 175, 55, 0.4); }
        .app-btn-outline { background: transparent; color: white; border: 1.5px solid white; }

        /* Stats Grid */
        .app-stats-grid {
          display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px;
          margin: -30px 20px 20px; position: relative; z-index: 10;
        }
        .app-stat-card {
          background: white; padding: 12px 5px; border-radius: 16px; text-align: center;
          box-shadow: 0 5px 15px rgba(0,0,0,0.05); border-bottom: 3px solid var(--app-gold);
        }
        .app-stat-card h3 { font-size: 1.2rem; color: var(--app-green); margin: 0; line-height: 1.2; }
        .app-stat-card p { font-size: 0.75rem; color: #64748b; margin: 0; font-weight: 600; }

        /* Notice Board */
        .app-notice {
          margin: 0 20px 25px; background: #FFF8E1; border-left: 4px solid var(--app-gold);
          border-radius: 12px; padding: 15px; box-shadow: 0 4px 10px rgba(0,0,0,0.05);
        }
        .app-notice-title { display: flex; align-items: center; gap: 8px; font-weight: 800; color: #B45309; font-size: 1rem; margin-bottom: 10px; }
        .app-notice-item { display: flex; gap: 10px; font-size: 0.9rem; margin-bottom: 8px; border-bottom: 1px dashed #FDE68A; padding-bottom: 8px; }
        .app-notice-item:last-child { border: none; margin: 0; padding: 0; }
        .app-notice-date { font-weight: 700; color: #92400E; min-width: 50px; font-size: 0.8rem; margin-top: 2px;}

        /* Section Headers */
        .app-section { padding: 20px 0; }
        .app-section-header { display: flex; justify-content: space-between; align-items: center; padding: 0 20px; margin-bottom: 15px; }
        .app-section-title { font-size: 1.3rem; font-weight: 800; color: var(--app-green); margin: 0; position: relative; }
        .app-section-title::after { content: ''; position: absolute; bottom: -5px; left: 0; width: 40px; height: 3px; background: var(--app-gold); border-radius: 10px; }
        .app-view-all { font-size: 0.9rem; color: var(--app-green); font-weight: 600; text-decoration: none; display: flex; align-items: center; gap: 4px; }

        /* Horizontal Scrolls (App-like) */
        .app-horizontal-scroll {
          display: flex; overflow-x: auto; scroll-snap-type: x mandatory;
          gap: 15px; padding: 5px 20px 20px; -webkit-overflow-scrolling: touch;
        }
        .app-horizontal-scroll::-webkit-scrollbar { display: none; }
        
        /* Pillar Cards */
        .app-pillar-card {
          flex-shrink: 0; width: 220px; scroll-snap-align: start;
          background: white; border-radius: 20px; padding: 20px; box-shadow: 0 5px 15px rgba(0,0,0,0.04);
          border: 1px solid #E2E8F0;
        }
        .app-pillar-icon { width: 50px; height: 50px; border-radius: 12px; display: grid; place-items: center; margin-bottom: 15px; }
        .app-pillar-card h3 { font-size: 1.1rem; margin-bottom: 8px; color: #1E293B; }
        .app-pillar-card p { font-size: 0.85rem; color: #64748B; line-height: 1.5; margin: 0; }

        /* Event Cards */
        .app-event-card {
          flex-shrink: 0; width: 280px; scroll-snap-align: start;
          background: white; border-radius: 20px; padding: 20px; box-shadow: 0 5px 15px rgba(0,0,0,0.04);
          border-left: 4px solid var(--app-green);
        }
        .app-event-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }
        .app-event-badge { background: #DCFCE7; color: #166534; padding: 4px 10px; border-radius: 50px; font-size: 0.75rem; font-weight: 700; }
        .app-event-date { font-size: 0.8rem; color: #64748B; display: flex; align-items: center; gap: 4px; }
        .app-event-card h3 { font-size: 1.1rem; margin-bottom: 8px; color: #1E293B; line-height: 1.3; }
        .app-event-card p { font-size: 0.85rem; color: #64748B; line-height: 1.5; margin: 0; }

        /* Gallery Preview */
        .app-gallery-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px; padding: 0 20px; }
        .app-gallery-item {
          aspect-ratio: 1; border-radius: 16px; background: #E2E8F0;
          background-size: cover; background-position: center; position: relative; overflow: hidden;
        }
        .app-gallery-item .caption {
          position: absolute; bottom: 0; left: 0; right: 0;
          background: linear-gradient(transparent, rgba(0,0,0,0.8));
          color: white; padding: 15px 10px 8px; font-size: 0.8rem; font-weight: 600;
        }

        /* Review Form */
        .app-review-section { padding: 20px; margin-top: 10px; }
        .app-review-form {
          background: white; padding: 20px; border-radius: 20px;
          box-shadow: 0 5px 20px rgba(0,0,0,0.05); display: flex; flex-direction: column; gap: 12px;
        }
        .app-review-form input, .app-review-form textarea {
          width: 100%; padding: 14px; border-radius: 12px; border: 1.5px solid #E2E8F0;
          font-family: inherit; font-size: 0.95rem; background: #F8FAFC;
        }
        .app-review-form input:focus, .app-review-form textarea:focus {
          outline: none; border-color: var(--app-gold); background: white;
        }
        .app-review-form button {
          background: var(--app-green); color: white; border: none; padding: 14px;
          border-radius: 12px; font-weight: 700; font-size: 1rem; cursor: pointer;
          display: flex; justify-content: center; align-items: center; gap: 8px;
        }

        /* Bottom Navigation Bar */
        .app-bottom-nav {
          position: fixed; bottom: 0; left: 0; right: 0; max-width: 600px; margin: 0 auto;
          background: rgba(255, 255, 255, 0.95); backdrop-filter: blur(10px);
          display: flex; justify-content: space-around; align-items: center;
          padding: 10px 0 calc(10px + env(safe-area-inset-bottom)); 
          border-top: 1px solid #E2E8F0; z-index: 1000;
          box-shadow: 0 -5px 20px rgba(0,0,0,0.05);
        }
        .app-nav-item {
          display: flex; flex-direction: column; align-items: center; gap: 4px;
          color: #94A3B8; text-decoration: none; font-size: 0.7rem; font-weight: 600;
        }
        .app-nav-item.active { color: var(--app-green); }
        .app-nav-item svg { transition: transform 0.2s; }
        .app-nav-item.active svg { transform: translateY(-2px); color: var(--app-gold); }

        /* Desktop adjustments */
        @media (min-width: 769px) {
          .app-home-wrapper { margin: 20px auto; border-radius: 30px; box-shadow: 0 20px 50px rgba(0,0,0,0.1); overflow: hidden; }
          .app-bottom-nav { display: none; }
        }
      `}</style>

      <div className="app-home-wrapper">
        {/* Top App Bar (Mobile Only) */}
        <div className="app-top-bar">
          <div className="brand-name">
            <img src="/logo.png" alt="Logo" />
            আবিদর পাড়া হিলফুল ফুজুল
          </div>
          <button className="menu-btn" onClick={() => navigate('/login')}>
            <Icon name="user" size={24} />
          </button>
        </div>

        {/* Hero Section */}
        <section className="app-hero">
          <div className="app-logo-container">
            {/* এখানে আপনার লোগো টি বসবে, public ফোল্ডারে logo.png নামে রাখুন */}
            <img src="/logo.png" alt="হিলফুল ফুজুল লোগো" onError={(e) => { e.target.src = 'https://res.cloudinary.com/vqcb8cvu/image/upload/f_auto,q_auto/hilful-fujul-logo'; }} />
          </div>
          <h1>আবিদর পাড়া হিলফুল ফুজুল</h1>
          <p className="tagline">"আমরাই গড়বো আগামী দিন, স্বপ্নে মনার বাংলাদেশ"</p>
          
          <div className="cta-btns">
            <Link to="/membership" className="btn app-btn-gold">
              <Icon name="user-plus" size={18} /> সদস্য হোন
            </Link>
            <Link to="/activities" className="btn app-btn-outline">
              কার্যক্রম
            </Link>
          </div>
        </section>

        {/* Stats */}
        <div className="app-stats-grid">
          <div className="app-stat-card"><h3>{stats.members}</h3><p>সদস্য</p></div>
          <div className="app-stat-card"><h3>{stats.events}</h3><p>ইভেন্ট</p></div>
          <div className="app-stat-card"><h3>{stats.yearsRunning}</h3><p>বছর</p></div>
          <div className="app-stat-card"><h3>{stats.benefited}</h3><p>উপকৃত</p></div>
        </div>

        {/* Notice Board */}
        {notices.length > 0 && (
          <div className="app-notice">
            <div className="app-notice-title"><Icon name="megaphone" size={18} /> জরুরি নোটিশ</div>
            {notices.slice(0, 3).map(n => (
              <div className="app-notice-item" key={n._id}>
                <div className="app-notice-date">{formatNoticeDate(n.event_date)}</div>
                <div><strong>{n.title}</strong> - {n.description}</div>
              </div>
            ))}
          </div>
        )}

        {/* Mission / About */}
        <section className="app-section" style={{ padding: '20px' }}>
          <div style={{ background: 'white', padding: '20px', borderRadius: '20px', boxShadow: '0 5px 15px rgba(0,0,0,0.04)', borderTop: '4px solid var(--app-green)' }}>
            <h2 style={{ fontSize: '1.2rem', color: 'var(--app-green)', marginBottom: '10px' }}>আমাদের লক্ষ্য</h2>
            <p style={{ fontSize: '0.9rem', color: '#475569', lineHeight: 1.6 }}>
              আবিদর পাড়া হিলফুল ফুজুল একটি অরাজনৈতিক, সমাজসেবামূলক ও শিক্ষামূলক সংগঠন। সুস্থ, আলোকিত ও আদর্শ সমাজ গঠনে আমরা কাজ করে যাচ্ছি। 
            </p>
          </div>
        </section>

        {/* Three Pillars (Horizontal Scroll) */}
        <section className="app-section">
          <div className="app-section-header">
            <h2 className="app-section-title">আমাদের স্তম্ভ</h2>
          </div>
          <div className="app-horizontal-scroll">
            {pillars.map((p, i) => (
              <div className="app-pillar-card" key={i}>
                <div className="app-pillar-icon" style={{ background: `${p.color}15`, color: p.color }}>
                  <Icon name={p.icon} size={24} strokeWidth={2.5} />
                </div>
                <h3>{p.title}</h3>
                <p>{p.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Events (Horizontal Scroll) */}
        <section className="app-section" style={{ background: 'white', borderRadius: '30px 30px 0 0', paddingTop: '30px' }}>
          <div className="app-section-header">
            <h2 className="app-section-title">আসন্ন কার্যক্রম</h2>
            <Link to="/activities" className="app-view-all">সব দেখুন <Icon name="chevron-right" size={16}/></Link>
          </div>
          <div className="app-horizontal-scroll">
            {loading ? [1, 2].map(i => <Skeleton key={i} variant="card" />) : events.slice(0, 3).map(e => (
              <div className="app-event-card" key={e._id}>
                <div className="app-event-header">
                  <span className="app-event-badge">{e.type === 'event' ? 'ইভেন্ট' : 'নোটিশ'}</span>
                  <span className="app-event-date"><Icon name="calendar" size={14} /> {formatDate(e.event_date)}</span>
                </div>
                <h3>{e.title}</h3>
                <p>{e.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Gallery Preview */}
        <section className="app-section" style={{ background: 'white', paddingBottom: '30px' }}>
          <div className="app-section-header">
            <h2 className="app-section-title">গ্যালারি</h2>
            <Link to="/gallery" className="app-view-all">সব দেখুন <Icon name="chevron-right" size={16}/></Link>
          </div>
          <div className="app-gallery-grid">
            {loading ? [1, 2, 3, 4].map(i => <Skeleton key={i} variant="card" />) : gallery.slice(0, 4).map((g, i) => (
              <div key={g._id || i} className="app-gallery-item" style={g.imageUrl ? { backgroundImage: `url('${g.imageUrl}')` } : {}}>
                <div className="caption">{g.title}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Review Section */}
        <section className="app-review-section">
          <div className="app-section-header" style={{ padding: 0 }}>
            <h2 className="app-section-title">মতামত দিন</h2>
          </div>
          <div className="app-review-form">
            <input type="text" placeholder="আপনার নাম" required value={reviewForm.name} onChange={e => setReviewForm({...reviewForm, name: e.target.value})} />
            <input type="text" placeholder="আপনি কে? (যেমন: সদস্য)" value={reviewForm.role} onChange={e => setReviewForm({...reviewForm, role: e.target.value})} />
            <textarea rows="3" placeholder="আপনার মতামত লিখুন..." required value={reviewForm.text} onChange={e => setReviewForm({...reviewForm, text: e.target.value})}></textarea>
            <button type="button" onClick={handleReviewSubmit} disabled={reviewLoading}>
              <Icon name="send" size={18} /> {reviewLoading ? 'পাঠানো হচ্ছে...' : 'রিভিউ পাঠান'}
            </button>
          </div>
        </section>

        {/* Bottom Navigation Bar (Mobile App Style) */}
        <nav className="app-bottom-nav">
          <Link to="/" className="app-nav-item active">
            <Icon name="home" size={22} />
            <span>হোম</span>
          </Link>
          <Link to="/activities" className="app-nav-item">
            <Icon name="calendar" size={22} />
            <span>ইভেন্ট</span>
          </Link>
          <Link to="/gallery" className="app-nav-item">
            <Icon name="image" size={22} />
            <span>গ্যালারি</span>
          </Link>
          <Link to="/login" className="app-nav-item">
            <Icon name="user" size={22} />
            <span>প্রোফাইল</span>
          </Link>
        </nav>
      </div>
    </>
  );
}