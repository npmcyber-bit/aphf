import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api';
import Icon from '../components/Icon';
import Skeleton from '../components/Skeleton';

const CATS = {
  all: 'সব',
  Social: 'সমাজসেবা',
  Sports: 'ক্রীড়া',
  Education: 'শিক্ষা',
  Others: 'অন্যান্য',
};

function FlowerPlaceholder({ size = '45%' }) {
  return (
    <svg viewBox="0 0 100 100" style={{ width: size, height: size, opacity: 0.9 }} xmlns="http://www.w3.org/2000/svg">
      <g fill="white">
        <ellipse cx="50" cy="30" rx="10" ry="17" />
        <ellipse cx="50" cy="30" rx="10" ry="17" transform="rotate(72 50 50)" />
        <ellipse cx="50" cy="30" rx="10" ry="17" transform="rotate(144 50 50)" />
        <ellipse cx="50" cy="30" rx="10" ry="17" transform="rotate(216 50 50)" />
        <ellipse cx="50" cy="30" rx="10" ry="17" transform="rotate(288 50 50)" />
      </g>
      <circle cx="50" cy="50" r="9" fill="#ffa726" />
      <circle cx="50" cy="50" r="5" fill="#f57c00" />
    </svg>
  );
}

export default function Gallery() {
  const [items, setItems] = useState([]);
  const [albums, setAlbums] = useState([]);
  const [activeAlbum, setActiveAlbum] = useState(null); 
  const [cat, setCat] = useState('all');
  const [loading, setLoading] = useState(true);
  
  const [selectedImage, setSelectedImage] = useState(null); 

  useEffect(() => {
    setLoading(true);
    api.getGallery(cat)
      .then(data => {
        setItems(data);
        
        const albumMap = {};
        data.forEach(item => {
          const albumName = item.album || 'সাধারণ';
          if (!albumMap[albumName]) {
            albumMap[albumName] = {
              name: albumName,
              cover: item.imageUrl,
              count: 0,
              photos: []
            };
          }
          albumMap[albumName].count += 1;
          albumMap[albumName].photos.push(item);
        });

        setAlbums(Object.values(albumMap));
        setActiveAlbum(null); 
      })
      .catch(err => console.error("Gallery error:", err))
      .finally(() => setLoading(false));
  }, [cat]);

  const openLightbox = (img) => setSelectedImage(img);
  const closeLightbox = () => setSelectedImage(null);

  useEffect(() => {
    if (selectedImage) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [selectedImage]);

  return (
    <>
      <style>{`
        /* ==========================================
           📱 APP-LIKE MOBILE FIRST CSS (GALLERY)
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

        .app-gallery-wrapper {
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
          gap: 5px; font-weight: 600; font-size: 0.95rem; cursor: pointer; background: none; border: none;
        }
        .app-top-bar .page-title { font-size: 1.1rem; font-weight: 700; margin: 0; }

        /* Header Section */
        .app-gallery-header {
          text-align: center; padding: 35px 20px 20px; position: relative; z-index: 1;
          animation: fadeUp 0.6s ease-out;
        }
        .app-gallery-badge {
          display: inline-flex; align-items: center; gap: 6px; padding: 6px 16px;
          background: rgba(212, 175, 55, 0.15); border: 1px solid rgba(212, 175, 55, 0.4);
          border-radius: 99px; color: #92400E; font-size: 0.8rem; font-weight: 700;
          margin-bottom: 12px;
        }
        .app-gallery-header h1 {
          font-size: 1.8rem; font-weight: 900; color: var(--app-green); margin-bottom: 10px;
        }
        .app-gallery-header p {
          color: #475569; font-size: 0.95rem; line-height: 1.6; max-width: 400px; margin: 0 auto;
        }

        /* Scrollable Filters */
        .app-filter-scroll {
          display: flex; overflow-x: auto; gap: 8px; padding: 0 20px 20px;
          scroll-snap-type: x mandatory; -webkit-overflow-scrolling: touch;
        }
        .app-filter-scroll::-webkit-scrollbar { display: none; }
        .app-filter-btn {
          flex-shrink: 0; scroll-snap-align: start; padding: 8px 18px; border-radius: 99px;
          background: white; color: #64748B; border: 1px solid #E2E8F0;
          font-size: 0.85rem; font-weight: 700; cursor: pointer; transition: all 0.2s;
        }
        .app-filter-btn.active {
          background: var(--app-green); color: white; border-color: var(--app-green);
          box-shadow: 0 4px 10px rgba(15, 61, 46, 0.2);
        }

        /* Album Grid (2 columns) */
        .app-album-grid {
          display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px; padding: 0 20px 30px;
        }
        .app-album-card {
          position: relative; border-radius: 16px; overflow: hidden; aspect-ratio: 1;
          box-shadow: 0 4px 10px rgba(0,0,0,0.05); cursor: pointer;
          transition: transform 0.2s; border: 2px solid white;
        }
        .app-album-card:active { transform: scale(0.96); }
        .app-album-cover { width: 100%; height: 100%; object-fit: cover; }
        .app-album-overlay {
          position: absolute; inset: 0; display: flex; flex-direction: column;
          justify-content: flex-end; padding: 15px; background: linear-gradient(transparent 30%, rgba(0,0,0,0.8));
          color: white;
        }
        .app-album-overlay h3 { font-size: 0.95rem; font-weight: 800; margin: 0 0 4px 0; line-height: 1.3; }
        .app-album-overlay p { font-size: 0.75rem; color: rgba(255,255,255,0.9); display: flex; align-items: center; gap: 4px; margin: 0; }

        /* Inside Album View */
        .app-inner-header {
          display: flex; align-items: center; gap: 12px; padding: 0 20px 15px;
        }
        .app-inner-header .back-btn {
          background: white; border: 1px solid #E2E8F0; padding: 8px 12px; border-radius: 10px;
          display: flex; align-items: center; gap: 6px; cursor: pointer; font-weight: 700;
          color: var(--app-green); font-size: 0.85rem; box-shadow: 0 2px 5px rgba(0,0,0,0.02);
        }
        .app-inner-header h2 { font-size: 1.2rem; font-weight: 800; color: var(--app-green); margin: 0; }

        .app-photo-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px; padding: 0 20px 30px; }
        .app-photo-card {
          border-radius: 12px; overflow: hidden; background: white; box-shadow: 0 2px 8px rgba(0,0,0,0.04);
          display: flex; flex-direction: column;
        }
        .app-photo-img-wrapper { aspect-ratio: 1; overflow: hidden; position: relative; cursor: pointer; background: #E2E8F0; }
        .app-photo-img-wrapper img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.3s; }
        .app-photo-card:active .app-photo-img-wrapper img { transform: scale(1.05); }
        .app-photo-details { padding: 10px; }
        .app-photo-title { font-size: 0.85rem; font-weight: 700; color: #1E293B; margin: 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }

        /* Empty State */
        .app-gallery-empty {
          grid-column: 1 / -1; display: flex; flex-direction: column; align-items: center;
          padding: 40px 20px; background: white; border-radius: 20px; border: 1px dashed #CBD5E1;
          color: #64748B; font-size: 0.95rem; text-align: center;
        }

        /* App-Style Lightbox */
        .app-lightbox {
          position: fixed; inset: 0; background: rgba(0,0,0,0.95); z-index: 9999;
          display: flex; flex-direction: column; animation: fadeIn 0.2s ease-out;
          backdrop-filter: blur(10px);
        }
        .app-lightbox-close {
          position: absolute; top: 15px; right: 15px; background: rgba(255,255,255,0.2);
          border: none; width: 40px; height: 40px; border-radius: 50%; color: white;
          display: flex; align-items: center; justify-content: center; cursor: pointer; z-index: 10;
        }
        .app-lightbox-close:active { background: rgba(255,255,255,0.4); transform: scale(0.9); }
        
        .app-lightbox-img-area {
          flex: 1.5; display: flex; align-items: center; justify-content: center; padding: 20px;
        }
        .app-lightbox-img-area img { max-width: 100%; max-height: 100%; object-fit: contain; border-radius: 8px; }
        
        .app-lightbox-details {
          flex: 1; background: white; border-radius: 24px 24px 0 0; padding: 25px 20px;
          overflow-y: auto; color: #1E293B; animation: slideUp 0.3s ease-out;
        }
        .app-lightbox-header { display: flex; align-items: center; gap: 12px; margin-bottom: 15px; }
        .app-lightbox-avatar {
          width: 40px; height: 40px; border-radius: 50%; background: var(--app-green);
          color: white; display: flex; align-items: center; justify-content: center;
        }
        .app-lightbox-meta h4 { font-size: 1rem; font-weight: 800; margin: 0; color: #111827; }
        .app-lightbox-meta span { font-size: 0.8rem; color: #6B7280; }
        
        .app-lightbox-title { font-size: 1.3rem; font-weight: 900; color: var(--app-green); margin-bottom: 10px; line-height: 1.3; }
        .app-lightbox-badges { display: flex; gap: 8px; margin-bottom: 15px; flex-wrap: wrap; }
        .app-lightbox-desc { font-size: 0.95rem; color: #4B5563; line-height: 1.6; }

        /* Animations */
        @keyframes fadeUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes slideUp { from { transform: translateY(100%); } to { transform: translateY(0); } }

        /* Desktop Adjustments */
        @media (min-width: 769px) {
          .app-gallery-wrapper { margin: 20px auto; border-radius: 30px; box-shadow: 0 20px 50px rgba(0,0,0,0.1); overflow: hidden; }
          .app-top-bar { display: none; }
          .app-gallery-header { padding-top: 50px; }
          .app-album-grid, .app-photo-grid { grid-template-columns: repeat(3, 1fr); gap: 15px; padding: 0 30px 40px; }
          
          /* Desktop Lightbox (Side by side) */
          .app-lightbox { flex-direction: row; padding: 40px; gap: 20px; }
          .app-lightbox-img-area { flex: 2; }
          .app-lightbox-details { flex: 1; border-radius: 20px; max-width: 400px; }
        }
      `}</style>

      <div className="app-gallery-wrapper">
        {/* Top App Bar (Mobile Only) */}
        <div className="app-top-bar">
          {activeAlbum ? (
            <button className="back-btn" onClick={() => setActiveAlbum(null)}>
              <Icon name="chevron-left" size={22} /> ফিরে যান
            </button>
          ) : (
            <Link to="/" className="back-btn">
              <Icon name="chevron-left" size={22} /> হোম
            </Link>
          )}
          <h1 className="page-title">{activeAlbum ? 'অ্যালবাম' : 'গ্যালারি'}</h1>
          <div style={{ width: 24 }}></div>
        </div>

        {/* Header */}
        {!activeAlbum && (
          <div className="app-gallery-header">
            <div className="app-gallery-badge">
              <Icon name="image" size={14} /> স্মৃতি সংরক্ষণ
            </div>
            <h1>আমাদের গ্যালারি</h1>
            <p>আমাদের কার্যক্রমের স্মরণীয় মুহূর্তগুলো অ্যালবাম আকারে দেখুন।</p>
          </div>
        )}

        {/* Category Filters */}
        {!activeAlbum && (
          <div className="app-filter-scroll">
            {Object.entries(CATS).map(([k, v]) => (
              <button key={k} className={`app-filter-btn ${cat === k ? 'active' : ''}`} onClick={() => setCat(k)}>
                {v}
              </button>
            ))}
          </div>
        )}

        {loading ? (
          <div className="app-album-grid">
             {[1, 2, 3, 4].map(i => <Skeleton key={i} variant="card" />)}
          </div>
        ) : activeAlbum ? (
          // === অ্যালবামের ভেতরের ছবি ===
          <>
            <div className="app-inner-header">
              <button className="back-btn" onClick={() => setActiveAlbum(null)}>
                <Icon name="arrow-left" size={16} /> অ্যালবাম
              </button>
              <h2>{activeAlbum}</h2>
            </div>
            <div className="app-photo-grid">
              {albums.find(a => a.name === activeAlbum)?.photos.map((g, i) => (
                <div key={g._id || i} className="app-photo-card" style={{ animationDelay: `${i * 0.05}s` }}>
                  <div className="app-photo-img-wrapper" onClick={() => openLightbox(g)}>
                    {g.imageUrl ? <img src={g.imageUrl} alt={g.title} loading="lazy" /> : <FlowerPlaceholder />}
                  </div>
                  <div className="app-photo-details">
                    <h4 className="app-photo-title">{g.title}</h4>
                  </div>
                </div>
              ))}
            </div>
          </>
        ) : albums.length === 0 ? (
          // === কোনো অ্যালবাম না থাকলে ===
          <div style={{ padding: '0 20px' }}>
            <div className="app-gallery-empty">
              <Icon name="image" size={48} style={{ opacity: 0.3, marginBottom: 16 }} />
              এই ক্যাটাগরিতে এখনো কোনো ছবি যুক্ত করা হয়নি।
            </div>
          </div>
        ) : (
          // === মেইন অ্যালবাম গ্রিড ===
          <div className="app-album-grid">
            {albums.map((album, i) => (
              <div 
                key={album.name} 
                className="app-album-card" 
                onClick={() => setActiveAlbum(album.name)}
                style={{ animationDelay: `${i * 0.05}s` }}
              >
                {album.cover ? (
                  <img src={album.cover} alt={album.name} className="app-album-cover" />
                ) : (
                  <div style={{ background: 'var(--app-green)', width: '100%', height: '100%' }} />
                )}
                <div className="app-album-overlay">
                  <h3>{album.name}</h3>
                  <p><Icon name="image" size={14} /> {album.count} টি ছবি</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* === Fullscreen App-Style Lightbox === */}
      {selectedImage && (
        <div className="app-lightbox" onClick={closeLightbox}>
          
          <button className="app-lightbox-close" onClick={closeLightbox}>
            <Icon name="x" size={24} />
          </button>
          
          <div className="app-lightbox-img-area" onClick={e => e.stopPropagation()}>
            {selectedImage.imageUrl ? (
               <img src={selectedImage.imageUrl} alt={selectedImage.title} />
            ) : (
               <FlowerPlaceholder size="60%" />
            )}
          </div>

          <div className="app-lightbox-details" onClick={e => e.stopPropagation()}>
            <div className="app-lightbox-header">
              <div className="app-lightbox-avatar">
                <Icon name="image" size={20} />
              </div>
              <div className="app-lightbox-meta">
                <h4>আবিদর পাড়া হিলফুল ফুজুল</h4>
                <span>{new Date(selectedImage.createdAt || Date.now()).toLocaleDateString('bn-BD', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
              </div>
            </div>

            <div className="app-lightbox-title">{selectedImage.title}</div>
            
            <div className="app-lightbox-badges">
              <span className="badge" style={{ background: '#E8F5E9', color: '#15803D' }}>অ্যালবাম: {selectedImage.album || 'সাধারণ'}</span>
              <span className="badge" style={{ background: '#FFF8E1', color: '#B45309' }}>{CATS[selectedImage.category] || selectedImage.category}</span>
            </div>

            <p className="app-lightbox-desc">
              {selectedImage.description && selectedImage.description.trim() !== '' 
                ? selectedImage.description 
                : 'এই ছবির কোনো বিবরণ দেওয়া হয়নি।'}
            </p>
          </div>

        </div>
      )}
    </>
  );
}