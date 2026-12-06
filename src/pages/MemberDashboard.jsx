import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../components/Toast';
import { api } from '../api';
import Icon from '../components/Icon';
import Skeleton from '../components/Skeleton';

export default function AdminDashboard() {
  const { user, logout } = useAuth();
  const toast = useToast();
  const [tab, setTab] = useState('members');
  const [data, setData] = useState({ members: [], events: [], gallery: [], committee: [] });
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    try {
      const [members, events, gallery, committee] = await Promise.all([
        api.getMembers(),
        api.getEvents(),
        api.getGallery(),
        api.getCommittee(),
      ]);
      setData({ members, events, gallery, committee });
    } catch (error) {
      toast('ডাটা লোড করতে সমস্যা হয়েছে', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user) load();
  }, [user]);

  /* Members */
  const approve = async (id) => {
    try {
      await api.approveMember(id);
      await load();
      toast('সদস্য অনুমোদিত হয়েছে', 'success');
    } catch { toast('সমস্যা হয়েছে', 'error'); }
  };
  const delMember = async (id) => {
    if (!confirm('মুছবেন?')) return;
    try {
      await api.deleteMember(id);
      await load();
      toast('মুছে ফেলা হয়েছে', 'info');
    } catch { toast('সমস্যা হয়েছে', 'error'); }
  };

  /* Events */
  const [evForm, setEvForm] = useState({ title: '', description: '', event_date: '', type: 'event' });
  const addEvent = async (e) => {
    e.preventDefault();
    try {
      await api.createEvent(evForm);
      setEvForm({ title: '', description: '', event_date: '', type: 'event' });
      await load();
      toast('ইভেন্ট যোগ হয়েছে', 'success');
    } catch { toast('সমস্যা হয়েছে', 'error'); }
  };
  const delEvent = async (id) => {
    if (!confirm('মুছবেন?')) return;
    try {
      await api.deleteEvent(id);
      await load();
      toast('মুছে ফেলা হয়েছে', 'info');
    } catch { toast('সমস্যা হয়েছে', 'error'); }
  };

  /* Gallery */
  const [gForm, setGForm] = useState({ title: '', category: 'Social' });
  const [gFile, setGFile] = useState(null);
  const addGallery = async (e) => {
    e.preventDefault();
    if (!gFile) return toast('অনুগ্রহ করে একটি ছবি সিলেক্ট করুন', 'warning');
    
    try {
      const fd = new FormData();
      fd.append('title', gForm.title);
      fd.append('category', gForm.category);
      fd.append('image', gFile);
      
      await api.uploadGallery(fd);
      setGForm({ title: '', category: 'Social' });
      setGFile(null);
      const fileInput = document.getElementById('gal-file');
      if (fileInput) fileInput.value = '';
      
      await load();
      toast('গ্যালারি আইটেম যোগ হয়েছে', 'success');
    } catch {
      toast('ছবি আপলোডে সমস্যা হয়েছে', 'error');
    }
  };
  const delGallery = async (id) => {
    if (!confirm('মুছবেন?')) return;
    try {
      await api.deleteGalleryItem(id);
      await load();
      toast('মুছে ফেলা হয়েছে', 'info');
    } catch { toast('সমস্যা হয়েছে', 'error'); }
  };

  /* Committee */
  const [cForm, setCForm] = useState({ name: '', role: '' });
  const addCommittee = async (e) => {
    e.preventDefault();
    try {
      await api.createCommittee(cForm);
      setCForm({ name: '', role: '' });
      await load();
      toast('কমিটি সদস্য যোগ হয়েছে', 'success');
    } catch { toast('সমস্যা হয়েছে', 'error'); }
  };
  const delCommittee = async (id) => {
    if (!confirm('মুছবেন?')) return;
    try {
      await api.deleteCommittee(id);
      await load();
      toast('মুছে ফেলা হয়েছে', 'info');
    } catch { toast('সমস্যা হয়েছে', 'error'); }
  };

  const pending = data.members.filter(m => m.status === 'pending').length;

  const navItems = [
    { key: 'members', icon: 'users', label: 'সদস্য', badge: pending > 0 ? pending : null },
    { key: 'events', icon: 'calendar', label: 'ইভেন্ট' },
    { key: 'gallery', icon: 'image', label: 'গ্যালারি' },
    { key: 'committee', icon: 'briefcase', label: 'কমিটি' },
  ];

  return (
    <>
      <style>{`
        /* ==========================================
           📱 APP-LIKE ADMIN DASHBOARD (BUG FIXED)
           ========================================== */
        :root {
          --app-green: #0F3D2E; 
          --app-gold: #D4AF37;  
          --app-bg: #F4F9F4;    
          --app-card: #ffffff;
        }

        /* Hide global navbar & footer on mobile */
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
        .app-top-bar .title-area { display: flex; flex-direction: column; }
        .app-top-bar .page-title { font-size: 1.1rem; font-weight: 800; margin: 0; display: flex; align-items: center; gap: 6px; }
        .app-top-bar .welcome-text { font-size: 0.75rem; color: rgba(255,255,255,0.7); margin: 2px 0 0 0; }
        
        .app-top-bar .logout-btn { 
          background: rgba(255,255,255,0.15); border: 1px solid rgba(255,255,255,0.3);
          color: white; padding: 8px 14px; border-radius: 99px; font-size: 0.8rem; font-weight: 700;
          display: flex; align-items: center; gap: 6px; cursor: pointer; transition: all 0.2s;
        }
        .app-top-bar .logout-btn:active { transform: scale(0.95); background: rgba(255,255,255,0.3); }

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
          padding: 10px 16px; border-radius: 99px; font-size: 0.85rem; font-weight: 700;
          background: white; color: #64748B; border: 1px solid #E2E8F0;
          cursor: pointer; transition: all 0.2s;
        }
        .app-tab-btn.active {
          background: var(--app-green); color: white; border-color: var(--app-green);
          box-shadow: 0 4px 10px rgba(15, 61, 46, 0.2);
        }
        .app-tab-badge {
          background: var(--app-gold); color: var(--app-green);
          padding: 1px 6px; border-radius: 99px; font-size: 0.75rem; font-weight: 800;
        }

        /* Stats */
        .app-stats-grid {
          display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px;
          padding: 20px;
        }
        .app-stat-card {
          background: var(--app-card); padding: 15px 10px; border-radius: 16px; text-align: center;
          box-shadow: 0 4px 10px rgba(0,0,0,0.03); border-top: 3px solid var(--app-gold);
        }
        .app-stat-card h3 { font-size: 1.3rem; color: var(--app-green); margin: 0 0 4px 0; font-weight: 800; }
        .app-stat-card p { font-size: 0.75rem; color: #64748B; margin: 0; font-weight: 600; }

        /* Main Content Area */
        .app-content { padding: 0 20px 40px; flex: 1; }

        /* Form Cards */
        .app-form-card {
          background: var(--app-card); border-radius: 20px; padding: 20px;
          box-shadow: 0 5px 15px rgba(0,0,0,0.03); margin-bottom: 20px;
          border-top: 4px solid var(--app-green);
        }
        .app-form-card h3 {
          font-size: 1.1rem; color: var(--app-green); margin-bottom: 15px;
          display: flex; align-items: center; gap: 8px; border-bottom: 2px dashed #E2E8F0; padding-bottom: 10px;
        }
        .app-input-group { margin-bottom: 15px; }
        .app-input-group label { display: block; font-size: 0.85rem; font-weight: 700; color: #475569; margin-bottom: 6px; }
        .app-input-group input, .app-input-group textarea, .app-input-group select {
          width: 100%; padding: 14px 16px; border-radius: 12px; border: 1.5px solid #E2E8F0;
          font-family: inherit; font-size: 0.95rem; background: #F8FAFC; transition: all 0.2s; color: #1E293B;
        }
        .app-input-group input:focus, .app-input-group textarea:focus, .app-input-group select:focus {
          outline: none; border-color: var(--app-green); background: white; box-shadow: 0 0 0 4px rgba(15, 61, 46, 0.1);
        }
        .app-file-input {
          padding: 10px !important; background: white !important; border: 1.5px dashed #CBD5E1 !important;
        }
        
        .app-btn-primary {
          background: var(--app-green); color: white; border: none; padding: 14px 20px;
          border-radius: 12px; font-weight: 800; font-size: 1rem; cursor: pointer;
          display: flex; align-items: center; justify-content: center; gap: 8px; width: 100%;
          transition: all 0.2s; box-shadow: 0 4px 10px rgba(15, 61, 46, 0.2);
        }
        .app-btn-primary:active { transform: scale(0.97); }

        /* Mobile Card Lists (Replaces Tables) */
        .app-list { display: flex; flex-direction: column; gap: 12px; }
        .app-list-card {
          background: var(--app-card); border-radius: 16px; padding: 16px;
          box-shadow: 0 4px 10px rgba(0,0,0,0.03); border-left: 4px solid var(--app-green);
          display: flex; flex-direction: column; gap: 10px;
        }
        .app-list-header { display: flex; justify-content: space-between; align-items: flex-start; gap: 10px;}
        .app-list-title { font-weight: 800; color: #1E293B; font-size: 1rem; margin: 0 0 4px 0; }
        .app-list-sub { font-size: 0.8rem; color: #64748B; margin: 0; }
        
        .app-badge { padding: 4px 10px; border-radius: 99px; font-size: 0.75rem; font-weight: 700; display: inline-flex; align-items: center; gap: 4px;}
        .badge-approved { background: #DCFCE7; color: #15803D; }
        .badge-pending { background: #FEF3C7; color: #B45309; }

        .app-list-actions { display: flex; gap: 8px; border-top: 1px solid #F1F5F9; padding-top: 12px; }
        .app-btn-sm {
          flex: 1; padding: 10px; border-radius: 10px; font-size: 0.85rem; font-weight: 700;
          display: flex; align-items: center; justify-content: center; gap: 6px; border: none; cursor: pointer;
        }
        .app-btn-approve { background: #E8F5E9; color: #15803D; }
        .app-btn-approve:active { background: #C8E6C9; }
        .app-btn-delete { background: #FEE2E2; color: #B91C1C; }
        .app-btn-delete:active { background: #FECACA; }

        /* Gallery Grid */
        .app-gallery-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px; }
        .app-gallery-item {
          position: relative; aspect-ratio: 1; border-radius: 16px; overflow: hidden;
          box-shadow: 0 4px 10px rgba(0,0,0,0.1); background: #E2E8F0;
        }
        .app-gallery-item img { width: 100%; height: 100%; object-fit: cover; }
        .app-gallery-caption {
          position: absolute; bottom: 0; left: 0; right: 0;
          background: linear-gradient(transparent, rgba(0,0,0,0.85));
          color: #fff; font-size: 0.75rem; padding: 20px 10px 10px;
          white-space: nowrap; overflow: hidden; text-overflow: ellipsis; text-align: center; font-weight: 600;
        }
        .app-del-btn {
          position: absolute; top: 8px; right: 8px;
          background: rgba(220, 38, 38, 0.9); color: #fff;
          border: none; width: 32px; height: 32px; border-radius: 50%;
          display: flex; align-items: center; justify-content: center; cursor: pointer;
          backdrop-filter: blur(4px); transition: transform 0.2s;
        }
        .app-del-btn:active { transform: scale(0.85); }

        /* Desktop View Override */
        @media (min-width: 769px) {
          .app-admin-wrapper { margin: 20px auto; border-radius: 30px; box-shadow: 0 20px 50px rgba(0,0,0,0.1); overflow: hidden; }
          .app-top-bar { padding: 20px 30px; }
          .app-tab-scroll { padding: 15px 30px; }
          .app-content { padding: 0 30px 40px; }
          .app-list { display: grid; grid-template-columns: 1fr 1fr; }
          .app-gallery-grid { grid-template-columns: repeat(4, 1fr); gap: 15px; }
        }
      `}</style>

      <div className="app-admin-wrapper">
        {/* Top App Bar */}
        <div className="app-top-bar">
          <div className="title-area">
            <h1 className="page-title"><Icon name="settings" size={20} /> অ্যাডমিন প্যানেল</h1>
            <p className="welcome-text">স্বাগতম, {user?.name || 'অ্যাডমিন'}</p>
          </div>
          <button className="logout-btn" onClick={logout}>
            <Icon name="log-out" size={16} /> লগআউট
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
            <h3 style={{ color: '#2563EB' }}>{data.members.length - pending}</h3>
            <p>অনুমোদিত</p>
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
                          <p className="app-list-sub">{m.email}</p>
                          <p className="app-list-sub">ফোন: {m.phone || 'নেই'}</p>
                        </div>
                        <span className={`app-badge ${m.status === 'approved' ? 'badge-approved' : 'badge-pending'}`}>
                          <Icon name={m.status === 'approved' ? 'check' : 'clock'} size={12} />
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
                        <input value={evForm.title} onChange={e => setEvForm({ ...evForm, title: e.target.value })} required placeholder="যেমন: বার্ষিক ক্রিকেট টুর্নামেন্ট" />
                      </div>
                      <div className="app-input-group">
                        <label>বিবরণ</label>
                        <textarea rows="3" value={evForm.description} onChange={e => setEvForm({ ...evForm, description: e.target.value })} required placeholder="বিস্তারিত লিখুন..." />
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
                      <button type="submit" className="app-btn-primary"><Icon name="plus" size={18} /> যোগ করুন</button>
                    </form>
                  </div>

                  <div className="app-list">
                    {data.events.length === 0 ? <p style={{ textAlign: 'center', color: '#64748B' }}>কোনো ইভেন্ট নেই</p> : data.events.map(e => (
                      <div className="app-list-card" key={e._id}>
                        <div className="app-list-header">
                          <div>
                            <h4 className="app-list-title">{e.title}</h4>
                            <p className="app-list-sub">{new Date(e.event_date).toLocaleDateString('bn-BD')}</p>
                          </div>
                          <span className={`app-badge ${e.type === 'event' ? 'badge-approved' : 'badge-pending'}`}>
                            {e.type === 'event' ? 'ইভেন্ট' : 'নোটিশ'}
                          </span>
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
                    <h3><Icon name="image" size={18} /> নতুন ছবি</h3>
                    <form onSubmit={addGallery}>
                      <div className="app-input-group">
                        <label>শিরোনাম</label>
                        <input value={gForm.title} onChange={e => setGForm({ ...gForm, title: e.target.value })} required placeholder="ছবির নাম..." />
                      </div>
                      <div className="app-input-group">
                        <label>ক্যাটাগরি</label>
                        <select value={gForm.category} onChange={e => setGForm({ ...gForm, category: e.target.value })}>
                          <option value="Social">সমাজসেবা</option>
                          <option value="Sports">ক্রীড়া</option>
                          <option value="Education">শিক্ষা</option>
                          <option value="Others">অন্যান্য</option>
                        </select>
                      </div>
                      <div className="app-input-group">
                        <label>ছবি সিলেক্ট করুন</label>
                        <input id="gal-file" type="file" accept="image/*" onChange={e => setGFile(e.target.files[0])} className="app-file-input" required />
                      </div>
                      <button type="submit" className="app-btn-primary"><Icon name="upload" size={18} /> আপলোড করুন</button>
                    </form>
                  </div>

                  <div className="app-gallery-grid">
                    {data.gallery.length === 0 ? (
                      <p style={{ color: '#64748B', gridColumn: '1 / -1', textAlign: 'center' }}>কোনো ছবি নেই</p>
                    ) : data.gallery.map(g => (
                      <div key={g._id} className="app-gallery-item">
                        {g.imageUrl ? <img src={g.imageUrl} alt={g.title} /> : <div style={{ width: '100%', height: '100%', background: '#E2E8F0' }} />}
                        <button className="app-del-btn" onClick={() => delGallery(g._id)}>
                          <Icon name="x" size={16} />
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
                        <input value={cForm.name} onChange={e => setCForm({ ...cForm, name: e.target.value })} required placeholder="সদস্যের নাম" />
                      </div>
                      <div className="app-input-group">
                        <label>পদবি</label>
                        <input value={cForm.role} onChange={e => setCForm({ ...cForm, role: e.target.value })} required placeholder="যেমন: সভাপতি" />
                      </div>
                      <button type="submit" className="app-btn-primary"><Icon name="plus" size={18} /> যোগ করুন</button>
                    </form>
                  </div>

                  <div className="app-list">
                    {data.committee.length === 0 ? <p style={{ textAlign: 'center', color: '#64748B' }}>কোনো কমিটি সদস্য নেই</p> : data.committee.map(c => (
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
            </>
          )}
        </main>
      </div>
    </>
  );
}