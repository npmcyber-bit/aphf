import { Link } from 'react-router-dom';
import Icon from '../components/Icon';

export default function Activities() {
  const items = [
    { icon: 'utensils', title: 'সুবিধাবঞ্চিত শিশুদের ইফতার', desc: '২০২৩ সালে ডাবলমুরিং ও আগ্রাবাদে বিশেষ ইফতার ও ঈদ উপহার বিতরণ।', color: 'red' },
    { icon: 'gift', title: 'ঈদ উপহার বিতরণ', desc: 'প্রতি বছর ঈদে সুবিধাবঞ্চিত পরিবারের মাঝে নতুন পোশাক ও খাদ্যসামগ্রী বিতরণ।', color: 'orange' },
    { icon: 'trophy', title: '৮ দলীয় ক্রিকেট টুর্নামেন্ট', desc: '২০২৫ সালে আগ্রাবাদে ৮ দলের অংশগ্রহণে ক্রিকেট টুর্নামেন্ট।', color: 'blue' },
    { icon: 'moon-star', title: 'সিরাত অলিম্পিয়াড', desc: '২০২৬ সালে আয়োজনের প্রস্তুতি — শিশু-কিশোরদের ইসলামি ও নৈতিক শিক্ষায় উৎসাহিত করতে।', color: 'purple' },
    { icon: 'book-open', title: 'শিক্ষা সহায়তা', desc: 'দরিদ্র ও মেধাবী শিক্ষার্থীদের শিক্ষা উপকরণ ও বৃত্তি সহায়তা।', color: 'green' },
    { icon: 'leaf', title: 'পরিবেশ সচেতনতা', desc: 'বৃক্ষরোপণ ও পরিচ্ছন্নতা অভিযানে স্থানীয় যুবসমাজের অংশগ্রহণ।', color: 'teal' },
  ];

  return (
    <>
      <style>{`
        /* ==========================================
           📱 APP-LIKE MOBILE FIRST CSS (ACTIVITIES)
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

        .app-act-wrapper {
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

        /* Header Section */
        .app-act-header {
          text-align: center; padding: 35px 20px 25px; position: relative; z-index: 1;
          animation: fadeUp 0.6s ease-out;
        }
        .app-act-badge {
          display: inline-flex; align-items: center; gap: 6px; padding: 6px 16px;
          background: rgba(212, 175, 55, 0.15); border: 1px solid rgba(212, 175, 55, 0.4);
          border-radius: 99px; color: #92400E; font-size: 0.8rem; font-weight: 700;
          margin-bottom: 12px;
        }
        .app-act-header h1 {
          font-size: 1.8rem; font-weight: 900; color: var(--app-green); margin-bottom: 10px;
        }
        .app-act-header p {
          color: #475569; font-size: 0.95rem; line-height: 1.6; max-width: 400px; margin: 0 auto;
        }

        /* Grid Layout */
        .app-act-grid {
          display: grid; grid-template-columns: 1fr; gap: 15px; padding: 0 20px 30px;
          position: relative; z-index: 1;
        }

        /* Activity Cards */
        .app-act-card {
          background: #fff; border-radius: 20px; padding: 20px;
          box-shadow: 0 4px 15px rgba(0,0,0,0.03);
          border: 1px solid #F1F5F9; border-left: 4px solid var(--app-green);
          display: flex; align-items: flex-start; gap: 15px;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          animation: fadeUp 0.6s ease-out both;
        }
        
        /* Tap/Press Effect for App feel */
        .app-act-card:active {
          transform: scale(0.97);
          background: #F8FAFC;
        }

        /* Icon Badges */
        .app-act-icon {
          width: 55px; height: 55px; border-radius: 16px; flex-shrink: 0;
          display: grid; place-items: center;
          box-shadow: inset 0 -3px 0 rgba(0,0,0,0.05);
          transition: transform 0.3s;
        }

        .icon-red { background: #FEE2E2; color: #B91C1C; }
        .icon-orange { background: #FEF3C7; color: #C2410C; }
        .icon-blue { background: #DBEAFE; color: #1E40AF; }
        .icon-purple { background: #F3E8FF; color: #6B21A8; }
        .icon-green { background: #DCFCE7; color: #15803D; }
        .icon-teal { background: #CCFBF1; color: #0F766E; }

        /* Card Content */
        .app-act-content { flex: 1; padding-top: 2px; }
        .app-act-content h3 {
          font-size: 1.1rem; font-weight: 800; color: #1E293B; margin-bottom: 6px; line-height: 1.3;
        }
        .app-act-content p {
          color: #64748B; font-size: 0.85rem; line-height: 1.5; margin: 0;
        }

        /* Animations */
        @keyframes fadeUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }

        /* Desktop / Tablet Adjustments */
        @media (min-width: 500px) {
          .app-act-grid { grid-template-columns: 1fr 1fr; }
        }
        @media (min-width: 769px) {
          .app-act-wrapper { margin: 20px auto; border-radius: 30px; box-shadow: 0 20px 50px rgba(0,0,0,0.1); overflow: hidden; background: var(--app-bg); }
          .app-top-bar { display: none; } /* Hide top bar on desktop */
          .app-act-header { padding-top: 50px; }
          .app-act-grid { padding-bottom: 50px; }
        }
      `}</style>

      <div className="app-act-wrapper">
        {/* Top App Bar (Mobile Only) */}
        <div className="app-top-bar">
          <Link to="/" className="back-btn">
            <Icon name="chevron-left" size={22} /> ফিরে যান
          </Link>
          <h1 className="page-title">কার্যক্রম</h1>
          <div style={{ width: 24 }}></div> {/* Spacer for centering */}
        </div>

        {/* 1. Header Section */}
        <div className="app-act-header">
          <div className="app-act-badge">
            <Icon name="award" size={14} /> আমাদের উদ্যোগ
          </div>
          <h1>আমাদের কার্যক্রম</h1>
          <p>সমাজসেবা, ক্রীড়া, শিক্ষা ও সংস্কৃতির মাধ্যমে একটি সুন্দর সমাজ গঠনে আমরা কাজ করে যাচ্ছি।</p>
        </div>

        {/* 2. Activities Grid */}
        <div className="app-act-grid">
          {items.map((it, i) => (
            <div 
              className="app-act-card" 
              key={i}
              style={{ animationDelay: `${i * 0.1}s` }} // Staggered Animation
            >
              <div className={`app-act-icon icon-${it.color}`}>
                <Icon name={it.icon} size={26} strokeWidth={2} />
              </div>
              <div className="app-act-content">
                <h3>{it.title}</h3>
                <p>{it.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}