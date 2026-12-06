import { useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api';
import { useToast } from '../components/Toast';
import Icon from '../components/Icon';
import Alert from '../components/Alert';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [alert, setAlert] = useState(null);
  const [loading, setLoading] = useState(false);
  const toast = useToast();

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setAlert(null);
    try {
      const r = await api.sendContact(form);
      setAlert({ type: 'success', msg: r.message });
      toast(r.message, 'success');
      setForm({ name: '', email: '', message: '' });
    } catch {
      setAlert({ type: 'error', msg: 'সমস্যা হয়েছে, আবার চেষ্টা করুন' });
    } finally {
      setLoading(false);
    }
  };

  const ch = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const cards = [
    { icon: 'map-pin', color: 'red', title: 'অফিস', desc: 'আগ্রাবাদ, ডাবলমুরিং, চট্টগ্রাম' },
    { icon: 'mail', color: 'blue', title: 'ইমেইল', desc: 'info@hilfulfujul.org' },
    { icon: 'phone', color: 'orange', title: 'ফোন', desc: '+880 1XXX-XXXXXX' },
    { icon: 'facebook', color: 'purple', title: 'ফেসবুক', desc: 'আবিদর পাড়া হিলফুল ফুজুল' },
  ];

  return (
    <>
      <style>{`
        /* ==========================================
           📱 APP-LIKE MOBILE FIRST CSS (CONTACT)
           ========================================== */
        :root {
          --app-green: #0F3D2E; 
          --app-gold: #D4AF37;  
          --app-bg: #F4F9F4;    
          --app-card: #ffffff;
        }

        /* Hide global navbar & footer on mobile for app-like feel */
        @media (max-width: 768px) {
          .navbar, footer { display: none !important; }
          .app-container { padding-top: 0 !important; padding-bottom: 70px; }
          body { background: var(--app-bg); }
        }

        .app-contact-wrapper {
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
        .app-contact-header {
          text-align: center; padding: 35px 20px 25px; position: relative; z-index: 1;
          animation: fadeUp 0.6s ease-out;
        }
        .app-contact-badge {
          display: inline-flex; align-items: center; gap: 6px; padding: 6px 16px;
          background: rgba(212, 175, 55, 0.15); border: 1px solid rgba(212, 175, 55, 0.4);
          border-radius: 99px; color: #92400E; font-size: 0.8rem; font-weight: 700;
          margin-bottom: 12px;
        }
        .app-contact-header h1 {
          font-size: 1.8rem; font-weight: 900; color: var(--app-green); margin-bottom: 10px;
        }
        .app-contact-header p {
          color: #475569; font-size: 0.95rem; line-height: 1.6; max-width: 400px; margin: 0 auto;
        }

        /* Info Cards Grid */
        .app-info-grid {
          display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px;
          padding: 0 20px 25px;
        }
        .app-info-card {
          background: var(--app-card); padding: 18px 12px; border-radius: 16px;
          text-align: center; box-shadow: 0 4px 10px rgba(0,0,0,0.03);
          border: 1px solid #F1F5F9; transition: transform 0.2s;
        }
        .app-info-card:active { transform: scale(0.96); }
        
        .app-icon-badge {
          width: 46px; height: 46px; border-radius: 12px;
          display: grid; place-items: center; margin: 0 auto 12px;
        }
        .c-red { background: #FEE2E2; color: #B91C1C; }
        .c-blue { background: #DBEAFE; color: #1E40AF; }
        .c-orange { background: #FEF3C7; color: #C2410C; }
        .c-purple { background: #F3E8FF; color: #6B21A8; }

        .app-info-card h3 { font-size: 0.95rem; font-weight: 800; color: #1E293B; margin-bottom: 4px; }
        .app-info-card p { font-size: 0.8rem; color: #64748B; line-height: 1.4; margin: 0; word-break: break-word; }

        /* Form Container */
        .app-form-wrapper {
          padding: 0 20px 30px; position: relative; z-index: 1;
          animation: fadeUp 0.7s ease-out 0.1s both;
        }
        .app-form-card {
          background: var(--app-card); border-radius: 20px; padding: 25px 20px;
          box-shadow: 0 10px 25px rgba(15, 61, 46, 0.08);
          border-top: 4px solid var(--app-green);
        }
        .app-form-title {
          display: flex; align-items: center; gap: 10px;
          font-size: 1.2rem; font-weight: 800; color: var(--app-green); margin-bottom: 20px;
          border-bottom: 2px dashed #E2E8F0; padding-bottom: 12px;
        }

        /* Input Groups (App Style) */
        .app-input-group { margin-bottom: 16px; }
        .app-input-group label {
          display: block; font-size: 0.85rem; font-weight: 700; color: #475569; margin-bottom: 6px;
        }
        .app-input-wrapper { position: relative; }
        .app-input-icon {
          position: absolute; top: 14px; left: 14px; color: #94A3B8;
          transition: color 0.3s;
        }
        .app-input-wrapper input, .app-input-wrapper textarea {
          width: 100%; padding: 14px 16px 14px 44px;
          border-radius: 12px; border: 1.5px solid #E2E8F0;
          background: #F8FAFC; font-family: inherit; font-size: 0.95rem;
          transition: all 0.2s; color: #1E293B;
        }
        .app-input-wrapper textarea { min-height: 120px; resize: vertical; }
        
        .app-input-wrapper input:focus, .app-input-wrapper textarea:focus {
          outline: none; border-color: var(--app-green); background: #fff;
          box-shadow: 0 0 0 3px rgba(15, 61, 46, 0.1);
        }
        .app-input-wrapper input:focus ~ .app-input-icon,
        .app-input-wrapper textarea:focus ~ .app-input-icon {
          color: var(--app-green);
        }

        /* Submit Button */
        .app-btn-submit {
          width: 100%; padding: 15px; border-radius: 12px;
          background: var(--app-green); color: white;
          font-size: 1rem; font-weight: 800; border: none; cursor: pointer;
          display: flex; align-items: center; justify-content: center; gap: 8px;
          box-shadow: 0 6px 15px rgba(15, 61, 46, 0.3);
          transition: all 0.2s;
        }
        .app-btn-submit:active:not(:disabled) { transform: scale(0.97); }
        .app-btn-submit:disabled { opacity: 0.7; cursor: not-allowed; }

        /* Animations */
        @keyframes fadeUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }

        /* Desktop / Larger Screen Adjustments */
        @media (min-width: 769px) {
          .app-contact-wrapper { margin: 20px auto; border-radius: 30px; box-shadow: 0 20px 50px rgba(0,0,0,0.1); overflow: hidden; }
          .app-top-bar { display: none; }
          .app-contact-header { padding-top: 50px; }
          .app-info-grid { grid-template-columns: repeat(4, 1fr); padding: 0 30px 30px; }
          .app-form-wrapper { padding: 0 40px 50px; }
        }
      `}</style>

      <div className="app-contact-wrapper">
        {/* Top App Bar (Mobile Only) */}
        <div className="app-top-bar">
          <Link to="/" className="back-btn">
            <Icon name="chevron-left" size={22} /> ফিরে যান
          </Link>
          <h1 className="page-title">যোগাযোগ</h1>
          <div style={{ width: 24 }}></div> {/* Spacer for centering */}
        </div>

        {/* Header */}
        <div className="app-contact-header">
          <div className="app-contact-badge">
            <Icon name="phone" size={14} /> যোগাযোগ
          </div>
          <h1>যোগাযোগ করুন</h1>
          <p>যেকোনো জিজ্ঞাসা বা পরামর্শের জন্য আমাদের সাথে যোগাযোগ করুন। আমরা আপনার কথা শুনতে সবসময় প্রস্তুত।</p>
        </div>

        {/* Info Cards */}
        <div className="app-info-grid">
          {cards.map((c, i) => (
            <div className="app-info-card" key={i}>
              <div className={`app-icon-badge c-${c.color}`}>
                <Icon name={c.icon} size={22} strokeWidth={2} />
              </div>
              <h3>{c.title}</h3>
              <p>{c.desc}</p>
            </div>
          ))}
        </div>

        {/* Contact Form */}
        <div className="app-form-wrapper">
          <div className="app-form-card">
            <h2 className="app-form-title">
              <Icon name="send" size={22} color="var(--app-green)" /> বার্তা পাঠান
            </h2>
            
            {alert && <div style={{ marginBottom: 15 }}><Alert type={alert.type}>{alert.msg}</Alert></div>}
            
            <form onSubmit={submit}>
              <div className="app-input-group">
                <label>আপনার নাম</label>
                <div className="app-input-wrapper">
                  <span className="app-input-icon"><Icon name="user" size={18} /></span>
                  <input name="name" placeholder="আপনার নাম লিখুন" value={form.name} onChange={ch} required />
                </div>
              </div>

              <div className="app-input-group">
                <label>ইমেইল</label>
                <div className="app-input-wrapper">
                  <span className="app-input-icon"><Icon name="mail" size={18} /></span>
                  <input type="email" name="email" placeholder="example@mail.com" value={form.email} onChange={ch} required />
                </div>
              </div>

              <div className="app-input-group">
                <label>বার্তা</label>
                <div className="app-input-wrapper">
                  <span className="app-input-icon" style={{ top: '14px' }}><Icon name="clipboard" size={18} /></span>
                  <textarea name="message" placeholder="আপনার বার্তা বা জিজ্ঞাসা এখানে লিখুন..." value={form.message} onChange={ch} required />
                </div>
              </div>

              <button type="submit" className="app-btn-submit" disabled={loading}>
                <Icon name="send" size={18} />
                {loading ? 'পাঠানো হচ্ছে...' : 'বার্তা পাঠান'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}