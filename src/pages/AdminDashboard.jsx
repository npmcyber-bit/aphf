import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../components/Toast';
import { api } from '../api';
import Icon from '../components/Icon';
import Skeleton from '../components/Skeleton';

export default function AdminDashboard() {
  const { user, logout } = useAuth();
  const toast = useToast();
  const [tab, setTab] = useState('members');
  const [data, setData] = useState({ members: [], events: [], gallery: [], committee: [], reviews: [] });
  const [config, setConfig] = useState({ yearsRunning: '৫+', benefited: '১০০০+' });
  const [loading, setLoading] = useState(true);

  // States for Gallery
  const [gForm, setGForm] = useState({ title: '', description: '', album: '', category: 'Social' });
  const [gFile, setGFile] = useState(null);
  const [isUploading, setIsUploading] = useState(false);
  const [isDeleting, setIsDeleting] = useState(null);

  const load = async () => {
    setLoading(true);
    try {
      const results = await Promise.allSettled([
        api.getMembers(), 
        api.getEvents(), 
        api.getGallery(), 
        api.getCommittee(), 
        api.getAdminReviews()
      ]);

      setData({
        members: results[0].status === 'fulfilled' ? results[0].value : [],
        events: results[1].status === 'fulfilled' ? results[1].value : [],
        gallery: results[2].status === 'fulfilled' ? results[2].value : [],
        committee: results[3].status === 'fulfilled' ? results[3].value : [],
        reviews: results[4].status === 'fulfilled' ? results[4].value : [],
      });

      const hasError = results.some(r => r.status === 'rejected');
      if (hasError) toast('কিছু ডাটা লোড করতে সমস্যা হয়েছে।', 'warning');
    } catch (err) {
      toast('সার্ভারের সাথে কানেক্ট করা যাচ্ছে না।', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { if (user) load(); }, [user]);

  /* Members */
  const approve = async (id) => { 
    try { await api.approveMember(id); await load(); toast('সদস্য অনুমোদিত হয়েছে', 'success'); } 
    catch { toast('সমস্যা হয়েছে', 'error'); }
  };
  const delMember = async (id) => { 
    if (!confirm('মুছবেন?')) return; 
    try { await api.deleteMember(id); await load(); toast('মুছে ফেলা হয়েছে', 'info'); } 
    catch { toast('সমস্যা হয়েছে', 'error'); }
  };

  /* Events */
  const [evForm, setEvForm] = useState({ title: '', description: '', event_date: '', type: 'event' });
  const addEvent = async (e) => { 
    e.preventDefault(); 
    try { await api.createEvent(evForm); setEvForm({ title: '', description: '', event_date: '', type: 'event' }); await load(); toast('ইভেন্ট যোগ হয়েছে', 'success'); } 
    catch { toast('সমস্যা হয়েছে', 'error'); }
  };
  const delEvent = async (id) => { 
    if (!confirm('মুছবেন?')) return; 
    try { await api.deleteEvent(id); await load(); toast('মুছে ফেলা হয়েছে', 'info'); } 
    catch { toast('সমস্যা হয়েছে', 'error'); }
  };

  /* Gallery */
  const addGallery = async (e) => { 
    e.preventDefault(); 
    if (!gFile) return toast('অনুগ্রহ করে একটি ছবি সিলেক্ট করুন', 'warning');
    
    setIsUploading(true);
    const fd = new FormData(); 
    fd.append('title', gForm.title); 
    fd.append('description', gForm.description);
    fd.append('album', gForm.album);
    fd.append('category', gForm.category); 
    fd.append('image', gFile); 

    try {
      await api.uploadGallery(fd); 
      setGForm({ title: '', description: '', album: '', category: 'Social' }); 
      setGFile(null); 
      const fileInput = document.getElementById('gal-file');
      if (fileInput) fileInput.value = '';
      
      await load(); 
      toast('ছবি সফলভাবে আপলোড হয়েছে', 'success'); 
    } catch (err) { 
      toast(err.response?.data?.message || 'ছবি আপলোডে সমস্যা হয়েছে', 'error'); 
    } finally {
      setIsUploading(false);
    }
  };

  const delGallery = async (id) => { 
    if (!confirm('আপনি কি নিশ্চিতভাবে এই ছবিটি ডিলিট করতে চান?')) return; 
    
    setIsDeleting(id);
    try { 
      await api.deleteGalleryItem(id); 
      setData(prev => ({
        ...prev,
        gallery: prev.gallery.filter(g => g._id !== id)
      }));
      toast('ছবি সফলভাবে ডিলিট হয়েছে', 'success'); 
    } 
    catch (err) { 
      toast(err.response?.data?.message || 'ডিলিট করতে সমস্যা হয়েছে', 'error'); 
    } 
    finally {
      setIsDeleting(null);
    }
  };

  /* Committee */
  const [cForm, setCForm] = useState({ name: '', role: '' });
  const addCommittee = async (e) => { 
    e.preventDefault(); 
    try { await api.createCommittee(cForm); setCForm({ name: '', role: '' }); await load(); toast('কমিটি সদস্য যোগ হয়েছে', 'success'); } 
    catch { toast('সমস্যা হয়েছে', 'error'); }
  };
  const delCommittee = async (id) => { 
    if (!confirm('মুছবেন?')) return; 
    try { await api.deleteCommittee(id); await load(); toast('মুছে ফেলা হয়েছে', 'info'); } 
    catch { toast('সমস্যা হয়েছে', 'error'); }
  };

  /* Reviews */
  const approveRev = async (id) => { 
    try { await api.approveReview(id); await load(); toast('রিভিউ অ্যাপ্রুভড', 'success'); } 
    catch { toast('সমস্যা হয়েছে', 'error'); }
  };
  const delRev = async (id) => { 
    if (!confirm('মুছবেন?')) return; 
    try { await api.deleteReview(id); await load(); toast('রিভিউ মুছে ফেলা হয়েছে', 'info'); } 
    catch { toast('সমস্যা হয়েছে', 'error'); }
  };

  /* Config Settings */
  const saveConfig = async (e) => {
    e.preventDefault();
    try {
      await api.updateConfig(config);
      toast('সেটিংস সেভ হয়েছে', 'success');
    } catch {
      toast('সেটিংস সেভ করতে সমস্যা হয়েছে', 'error');
    }
  };

  const pending = data.members.filter(m => m.status === 'pending').length;
  const pendingRevs = data.reviews.filter(r => r.status === 'pending').length;

  const navItems = [
    { key: 'members', icon: 'users', label: 'সদস্য', badge: pending > 0 ? pending : null },
    { key: 'events', icon: 'calendar', label: 'ইভেন্ট' },
    { key: 'gallery', icon: 'image', label: 'গ্যালারি' },
    { key: 'committee', icon: 'briefcase', label: 'কমিটি' },
    { key: 'reviews', icon: 'star', label: 'রিভিউ', badge: pendingRevs > 0 ? pendingRevs : null },
    { key: 'settings', icon: 'settings', label: 'সেটিংস' },
  ];

  return (
    <>
      <style>{`
        /* ==========================================
           📱 APP-LIKE ADMIN DASHBOARD CSS
           ========================================== */
        :root {
          --app-green: #0F3D2E; 
          --app-gold: #D4AF37;  
          --app-bg: #F4F9F4;    
          --app-card: #ffffff;
        }

        @media (max-width: 768px) {
          .navbar, footer { display: none !important; }
          .app-container { padding-top: 0 !important; padding-bottom: 20px; }
          body { background: var(--app-bg); }
        }

        .app-admin-wrapper {
          max-width: 600px; margin: 0 auto; background: var(--app-bg);
          min-height: 100vh; position: relative; font-family: 'Hind Siliguri', sans-serif;
          display: flex; flex-direction: column;
        }

        /* Top Bar */
        .app-top-bar {
          position: sticky; top: 0; z-index: 100;
          background: rgba(15, 61, 46, 0.95); backdrop-filter: blur(10px);
          color: white; padding: 15px 20px; display: flex; align-items: center; justify-content: space-between;
          border-bottom: 2px solid var(--app-gold);
        }
        .app-top-bar .page-title { font-size: 1.1rem; font-weight: 700; margin: 0; display: flex; align-items: center; gap: 8px; }
        .app-top-bar .logout-btn { 
          background: rgba(255,255,255,0.15); border: 1px solid rgba(255,255,255,0.3);
          color: white; padding: 6px 12px; border-radius: 99px; font-size: 0.8rem; 
          display: flex; align-items: center; gap: 4px; cursor: pointer;
        }

        /* Horizontal Scroll Tabs */
        .app-tab-scroll {
          display: flex; overflow-x: auto; gap: 8px; padding: 15px 20px;
          background: var(--app-bg); scroll-snap-type: x mandatory;
          -webkit-overflow-scrolling: touch; border-bottom: 1px solid #E2E8F0;
        }
        .app-tab-scroll::-webkit-scrollbar { display: none; }
        
        .app-tab-btn {
          flex-shrink: 0; scroll-snap-align: start;
          display: flex; align-items: center; gap: 6px;
          padding: 8px 16px; border-radius: 99px; font-size: 0.85rem; font-weight: 700;
          background: white; color: #64748B; border: 1px solid #E2E8F0;
          cursor: pointer; transition: all 0.2s;
        }
        .app-tab-btn.active {
          background: var(--app-green); color: white; border-color: var(--app-green);
          box-shadow: 0 4px 10px rgba(15, 61, 46, 0.2);
        }
        .app-tab-badge {
          background: var(--app-gold); color: var(--app-green);
          padding: 1px 6px; border-radius: 99px; font-size: 0.7rem; font-weight: 800;
        }

        /* Stats */
        .app-stats-grid {
          display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px;
          padding: 20px;
        }
        .app-stat-card {
          background: white; padding: 15px 10px; border-radius: 16px; text-align: center;
          box-shadow: 0 4px 10px rgba(0,0,0,0.03); border-top: 3px solid var(--app-gold);
        }
        .app-stat-card h3 { font-size: 1.3rem; color: var(--app-green); margin: 0 0 4px 0; font-weight: 800; }
        .app-stat-card p { font-size: 0.75rem; color: #64748B; margin: 0; font-weight: 600; }

        /* Main Content Area */
        .app-content { padding: 0 20px 30px; flex: 1; }

        /* Form Cards */
        .app-form-card {
          background: white; border-radius: 20px; padding: 20px;
          box-shadow: 0 5px 15px rgba(0,0,0,0.03); margin-bottom: 20px;
        }
        .app-form-card h3 {
          font-size: 1.1rem; color: var(--app-green); margin-bottom: 15px;
          display: flex; align-items: center; gap: 8px; border-bottom: 1px dashed #E2E8F0; padding-bottom: 10px;
        }
        .app-input-group { margin-bottom: 12px; }
        .app-input-group label { display: block; font-size: 0.85rem; font-weight: 700; color: #475569; margin-bottom: 6px; }
        .app-input-group input, .app-input-group textarea, .app-input-group select {
          width: 100%; padding: 12px 15px; border-radius: 12px; border: 1.5px solid #E2E8F0;
          font-family: inherit; font-size: 0.95rem; background: #F8FAFC; transition: all 0.2s;
        }
        .app-input-group input:focus, .app-input-group textarea:focus, .app-input-group select:focus {
          outline: none; border-color: var(--app-green); background: white; box-shadow: 0 0 0 3px rgba(15, 61, 46, 0.1);
        }
        
        .app-btn-primary {
          background: var(--app-green); color: white; border: none; padding: 12px 20px;
          border-radius: 12px; font-weight: 700; font-size: 0.95rem; cursor: pointer;
          display: flex; align-items: center; justify-content: center; gap: 8px; width: 100%;
          transition: all 0.2s;
        }
        .app-btn-primary:active { transform: scale(0.97); }
        .app-btn-primary:disabled { opacity: 0.7; cursor: not-allowed; }

        .app-btn-sm {
          padding: 8px 12px; border-radius: 8px; font-size: 0.8rem; font-weight: 700;
          display: inline-flex; align-items: center; gap: 4px; border: none; cursor: pointer;
        }
        .app-btn-approve { background: #DCFCE7; color: #15803D; }
        .app-btn-delete { background: #FEE2E2; color: #B91C1C; }

        /* Mobile Card Lists (Replaces Tables) */
        .app-list { display: flex; flex-direction: column; gap: 12px; }
        .app-list-card {
          background: white; border-radius: 16px; padding: 15px;
          box-shadow: 0 4px 10px rgba(0,0,0,0.03); border-left: 4px solid var(--app-green);
          display: flex; flex-direction: column; gap: 8px;
        }
        .app-list-header { display: flex; justify-content: space-between; align-items: flex-start; }
        .app-list-title { font-weight: 800; color: #1E293B; font-size: 1rem; margin: 0; }
        .app-list-sub { font-size: 0.8rem; color: #64748B; margin: 0; }
        .app-list-actions { display: flex; gap: 8px; margin-top: 5px; border-top: 1px solid #F1F5F9; padding-top: 10px; }

        /* Gallery Grid */
        .app-gallery-grid {
          display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px;
        }
        .app-gallery-item {
          position: relative; aspect-ratio: 1; border-radius: 12px; overflow: hidden;
          box-shadow: 0 4px 10px rgba(0,0,0,0.1);
        }
        .app-gallery-item img { width: 100%; height: 100%; object-fit: cover; }
        .app-gallery-caption {
          position: absolute; bottom: 0; left: 0; right: 0;
          background: linear-gradient(transparent, rgba(0,0,0,0.8));
          color: #fff; font-size: 0.75rem; padding: 20px 8px 6px;
          white-space: nowrap; overflow: hidden; text-overflow: ellipsis; text-align: center;
        }
        .app-del-btn {
          position: absolute; top: 6px; right: 6px;
          background: rgba(220, 38, 38, 0.9); color: #fff;
          border: none; width: 28px; height: 28px; border-radius: 50%;
          display: flex; align-items: center; justify-content: center; cursor: pointer;
        }

        .spinner {
          width: 18px; height: 18px; border: 2px solid rgba(255, 255, 255, 0.3);
          border-radius: 50%; border-top-color: #fff; animation: spin 1s linear infinite;
        }
        @keyframes spin { to { transform: rotate(360deg); } }

        /* Desktop View Override */
        @media (min-width: 769px) {
          .app-admin-wrapper { margin: 20px auto; border-radius: 30px; box-shadow: 0 20px 50px rgba(0,0,0,0.1); overflow: hidden; }
          .app-top-bar { padding: 20px; }
          .app-content { padding: 0 30px 30px; }
          .app-list { display: grid; grid-template-columns: 1fr 1fr; }
          .app-stats-grid { gap: 20px; }
          .app-gallery-grid { grid-template-columns: repeat(4, 1fr); }
        }
      `}</style>

      <div className="app-admin-wrapper">
        {/* Top App Bar */}
        <div className="app-top-bar">
          <h1 className="page-title"><Icon name="settings" size={20} /> অ্যাডমিন প্যানেল</h1>
          <button className="logout-btn" onClick={logout}>
            <Icon name="log-out" size={14} /> লগআউট
          </button>
        </div>

        {/* Scrollable Tab Bar */}
        <div className="app-tab-scroll">
          {navItems.map(item => (
            <button 
              key={item.key} 
              className={`app-tab-btn ${tab === item.key ? 'active' : ''}`} 
              onClick={() => setTab(item.key)}
            >
              <Icon name={item.icon} size={16} />
              <span>{item.label}</span>
              {item.badge && <span className="app-tab-badge">{item.badge}</span>}
            </button>
          ))}
        </div>

        {/* Stats */}
        <div className="app-stats-grid">
          <div className="app-stat-card">
            <h3>{data.members.length}</h3>
            <p>মোট সদস্য</p>
          </div>
          <div className="app-stat-card">
            <h3 style={{ color: '#D97706' }}>{pending}</h3>
            <p>অপেক্ষমাণ</p>
          </div>
          <div className="app-stat-card">
            <h3 style={{ color: '#2563EB' }}>{pendingRevs}</h3>
            <p>নতুন রিভিউ</p>
          </div>
        </div>

        {/* Main Content Area */}
        <main className="app-content">
          {loading ? <Skeleton variant="card" /> : (
            <>
              {/* MEMBERS TAB */}
              {tab === 'members' && (
                <div className="app-list">
                  {data.members.length === 0 ? <p style={{ textAlign: 'center', color: '#64748B' }}>কোনো সদস্য নেই</p> : data.members.map(m => (
                    <div className="app-list-card" key={m._id}>
                      <div className="app-list-header">
                        <div>
                          <h4 className="app-list-title">{m.name}</h4>
                          <p className="app-list-sub">{m.email} • {m.phone || 'ফোন নেই'}</p>
                        </div>
                        <span className={`badge badge-${m.status === 'approved' ? 'approved' : 'pending'}`}>
                          {m.status === 'approved' ? 'অনুমোদিত' : 'অপেক্ষমাণ'}
                        </span>
                      </div>
                      <div className="app-list-actions">
                        {m.status === 'pending' && (
                          <button className="app-btn-sm app-btn-approve" onClick={() => approve(m._id)}>
                            <Icon name="check" size={14} /> অনুমোদন
                          </button>
                        )}
                        <button className="app-btn-sm app-btn-delete" onClick={() => delMember(m._id)}>
                          <Icon name="trash" size={14} /> মুছুন
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* EVENTS TAB */}
              {tab === 'events' && (
                <>
                  <div className="app-form-card">
                    <h3><Icon name="plus" size={18} /> নতুন ইভেন্ট/নোটিশ</h3>
                    <form onSubmit={addEvent}>
                      <div className="app-input-group">
                        <label>শিরোনাম</label>
                        <input value={evForm.title} onChange={e => setEvForm({ ...evForm, title: e.target.value })} required />
                      </div>
                      <div className="app-input-group">
                        <label>বিবরণ</label>
                        <textarea rows="2" value={evForm.description} onChange={e => setEvForm({ ...evForm, description: e.target.value })} required />
                      </div>
                      <div className="app-input-group">
                        <label>তারিখ</label>
                        <input type="date" value={evForm.event_date} onChange={e => setEvForm({ ...evForm, event_date: e.target.value })} required />
                      </div>
                      <div className="app-input-group">
                        <label>ধরন</label>
                        <select value={evForm.type} onChange={e => setEvForm({ ...evForm, type: e.target.value })}>
                          <option value="event">ইভেন্ট</option>
                          <option value="notice">নোটিশ</option>
                        </select>
                      </div>
                      <button type="submit" className="app-btn-primary"><Icon name="plus" size={16} /> যোগ করুন</button>
                    </form>
                  </div>

                  <div className="app-list">
                    {data.events.map(e => (
                      <div className="app-list-card" key={e._id}>
                        <div className="app-list-header">
                          <div>
                            <h4 className="app-list-title">{e.title}</h4>
                            <p className="app-list-sub">{new Date(e.event_date).toLocaleDateString('bn-BD')}</p>
                          </div>
                          <span className={`badge ${e.type === 'event' ? 'badge-info' : 'badge-new'}`}>{e.type}</span>
                        </div>
                        <div className="app-list-actions">
                          <button className="app-btn-sm app-btn-delete" onClick={() => delEvent(e._id)}>
                            <Icon name="trash" size={14} /> মুছুন
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </>
              )}

              {/* GALLERY TAB */}
              {tab === 'gallery' && (
                <>
                  <div className="app-form-card">
                    <h3><Icon name="image" size={18} /> নতুন ছবি আপলোড</h3>
                    <form onSubmit={addGallery}>
                      <div className="app-input-group">
                        <label>ছবির নাম (Title)</label>
                        <input value={gForm.title} onChange={e => setGForm({ ...gForm, title: e.target.value })} required disabled={isUploading} />
                      </div>
                      <div className="app-input-group">
                        <label>অ্যালবামের নাম</label>
                        <input value={gForm.album} onChange={e => setGForm({ ...gForm, album: e.target.value })} placeholder="যেমন: ইফতার ২০২৪" required disabled={isUploading} />
                      </div>
                      <div className="app-input-group">
                        <label>বিবরণ</label>
                        <textarea rows="2" value={gForm.description} onChange={e => setGForm({ ...gForm, description: e.target.value })} disabled={isUploading} />
                      </div>
                      <div className="app-input-group">
                        <label>ক্যাটাগরি</label>
                        <select value={gForm.category} onChange={e => setGForm({ ...gForm, category: e.target.value })} disabled={isUploading}>
                          <option value="Social">সমাজসেবা</option>
                          <option value="Sports">ক্রীড়া</option>
                          <option value="Education">শিক্ষা</option>
                          <option value="Others">অন্যান্য</option>
                        </select>
                      </div>
                      <div className="app-input-group">
                        <label>ছবি সিলেক্ট করুন</label>
                        <input id="gal-file" type="file" accept="image/*" onChange={e => setGFile(e.target.files[0])} required disabled={isUploading} style={{ background: 'none', padding: '8px 0' }} />
                      </div>
                      <button type="submit" className="app-btn-primary" disabled={isUploading}>
                        {isUploading ? <><span className="spinner"></span> আপলোড হচ্ছে...</> : <><Icon name="plus" size={16} /> আপলোড করুন</>}
                      </button>
                    </form>
                  </div>

                  <div className="app-gallery-grid">
                    {data.gallery.length === 0 ? (
                      <p style={{ color: '#64748B', gridColumn: '1 / -1', textAlign: 'center' }}>কোনো ছবি নেই</p>
                    ) : data.gallery.map(g => (
                      <div key={g._id} className="app-gallery-item">
                        {g.imageUrl ? <img src={g.imageUrl} alt={g.title} /> : <div style={{ background: '#eee', width: '100%', height: '100%' }} />}
                        <button 
                          className="app-del-btn" 
                          onClick={() => delGallery(g._id)} 
                          disabled={isDeleting === g._id}
                        >
                          {isDeleting === g._id ? <span className="spinner" style={{width: 12, height: 12, borderWidth: 2}}></span> : <Icon name="trash" size={14} />}
                        </button>
                        <div className="app-gallery-caption">{g.title}</div>
                      </div>
                    ))}
                  </div>
                </>
              )}

              {/* COMMITTEE TAB */}
              {tab === 'committee' && (
                <>
                  <div className="app-form-card">
                    <h3><Icon name="briefcase" size={18} /> নতুন কমিটি সদস্য</h3>
                    <form onSubmit={addCommittee}>
                      <div className="app-input-group">
                        <label>নাম</label>
                        <input value={cForm.name} onChange={e => setCForm({ ...cForm, name: e.target.value })} required />
                      </div>
                      <div className="app-input-group">
                        <label>পদবি</label>
                        <input value={cForm.role} onChange={e => setCForm({ ...cForm, role: e.target.value })} required />
                      </div>
                      <button type="submit" className="app-btn-primary"><Icon name="plus" size={16} /> যোগ করুন</button>
                    </form>
                  </div>

                  <div className="app-list">
                    {data.committee.map(c => (
                      <div className="app-list-card" key={c._id}>
                        <div className="app-list-header">
                          <div>
                            <h4 className="app-list-title">{c.name}</h4>
                            <p className="app-list-sub">{c.role}</p>
                          </div>
                        </div>
                        <div className="app-list-actions">
                          <button className="app-btn-sm app-btn-delete" onClick={() => delCommittee(c._id)}>
                            <Icon name="trash" size={14} /> মুছুন
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </>
              )}

              {/* REVIEWS TAB */}
              {tab === 'reviews' && (
                <div className="app-list">
                  {data.reviews.length === 0 ? <p style={{ textAlign: 'center', color: '#64748B' }}>কোনো রিভিউ নেই</p> : data.reviews.map(r => (
                    <div className="app-list-card" key={r._id}>
                      <div className="app-list-header">
                        <div>
                          <h4 className="app-list-title">{r.name} <span style={{fontSize: '0.7rem', fontWeight: 'normal', color: '#64748B'}}>({r.role})</span></h4>
                          <p className="app-list-sub" style={{ marginTop: '4px', fontStyle: 'italic' }}>"{r.text}"</p>
                        </div>
                        <span className={`badge badge-${r.status === 'approved' ? 'approved' : 'pending'}`}>
                          {r.status === 'approved' ? 'অনুমোদিত' : 'অপেক্ষমাণ'}
                        </span>
                      </div>
                      <div className="app-list-actions">
                        {r.status === 'pending' && (
                          <button className="app-btn-sm app-btn-approve" onClick={() => approveRev(r._id)}>
                            <Icon name="check" size={14} /> অ্যাপ্রুভ
                          </button>
                        )}
                        <button className="app-btn-sm app-btn-delete" onClick={() => delRev(r._id)}>
                          <Icon name="trash" size={14} /> মুছুন
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* SETTINGS TAB */}
              {tab === 'settings' && (
                <div className="app-form-card">
                  <h3><Icon name="settings" size={18} /> ওয়েবসাইট সেটিংস</h3>
                  <p style={{ fontSize: '0.85rem', color: '#64748B', marginBottom: '15px' }}>
                    এখানে দেওয়া নাম্বারগুলো হোমপেজে স্বয়ংক্রিয়ভাবে আপডেট হবে।
                  </p>
                  <form onSubmit={saveConfig}>
                    <div className="app-input-group">
                      <label>বছরের পথচলা</label>
                      <input value={config.yearsRunning} onChange={e => setConfig({...config, yearsRunning: e.target.value})} placeholder="যেমন: ৫+" required />
                    </div>
                    <div className="app-input-group">
                      <label>উপকৃত মানুষের সংখ্যা</label>
                      <input value={config.benefited} onChange={e => setConfig({...config, benefited: e.target.value})} placeholder="যেমন: ১০০০+" required />
                    </div>
                    <button type="submit" className="app-btn-primary">সেভ করুন</button>
                  </form>
                </div>
              )}
            </>
          )}
        </main>
      </div>
    </>
  );
}