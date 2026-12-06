import { useState, useEffect, useRef } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../components/Toast';
import Icon from '../components/Icon';
import Alert from '../components/Alert';

// ==========================================
// Advanced Slider CAPTCHA Component
// ==========================================
function SliderCaptcha({ onVerify, reset }) {
  const [isVerified, setIsVerified] = useState(false);
  const [progress, setProgress] = useState(0);
  const trackRef = useRef(null);
  const handleRef = useRef(null);
  const isDragging = useRef(false); 
  const progressRef = useRef(0);

  useEffect(() => {
    if (reset) {
      setIsVerified(false);
      setProgress(0);
      progressRef.current = 0;
    }
  }, [reset]);

  const handlePointerDown = (e) => {
    if (isVerified) return;
    isDragging.current = true;
    if (handleRef.current) {
      handleRef.current.setPointerCapture(e.pointerId);
    }
    updateProgress(e.clientX);
  };

  const handlePointerMove = (e) => {
    if (!isDragging.current || isVerified) return;
    updateProgress(e.clientX);
  };

  const handlePointerUp = (e) => {
    if (!isDragging.current) return;
    isDragging.current = false;
    if (handleRef.current && handleRef.current.hasPointerCapture(e.pointerId)) {
      handleRef.current.releasePointerCapture(e.pointerId);
    }
    if (progressRef.current < 95) {
      setProgress(0);
      progressRef.current = 0;
    }
  };

  const updateProgress = (clientX) => {
    if (isVerified || !trackRef.current) return;
    const rect = trackRef.current.getBoundingClientRect();
    const handleWidth = 44; 
    const maxLeft = rect.width - handleWidth;
    
    let x = clientX - rect.left;
    let left = Math.max(0, Math.min(x - (handleWidth / 2), maxLeft));
    
    const newProgress = (left / maxLeft) * 100;
    setProgress(newProgress);
    progressRef.current = newProgress;

    if (newProgress >= 95) {
      setIsVerified(true);
      setProgress(100);
      progressRef.current = 100;
      onVerify(true);
    }
  };

  return (
    <div className={`slider-captcha-wrapper ${isVerified ? 'verified' : ''}`}>
      <div className="slider-track" ref={trackRef}>
        <div className="slider-fill" style={{ width: `${progress}%` }}></div>
        <span className="slider-text">
          {isVerified ? 'ভেরিফাইড সফল' : 'ডান দিকে স্লাইড করুন →'}
        </span>
        <div 
          className="slider-handle" 
          ref={handleRef}
          style={{ left: `calc(${progress}% - ${progress * 0.44}px)` }}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
        >
          {isVerified ? <Icon name="check" size={22} /> : <Icon name="chevron-right" size={22} />}
        </div>
      </div>
    </div>
  );
}

// ==========================================
// Main Login Component
// ==========================================
export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [alert, setAlert] = useState(null);
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  
  const [captchaVerified, setCaptchaVerified] = useState(false);
  const [resetCaptcha, setResetCaptcha] = useState(false);

  const { login } = useAuth();
  const toast = useToast();
  const nav = useNavigate();

  const ch = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const submit = async (e) => {
    e.preventDefault();
    setAlert(null);

    // বট প্রোটেক্টর চেক
    if (!captchaVerified) {
      setAlert({ type: 'error', msg: 'অনুগ্রহ করে ক্যাপচা ভেরিফাই করুন।' });
      return;
    }

    setLoading(true);
    try {
      const user = await login(form.email, form.password);
      toast(`স্বাগতম, ${user.name}!`, 'success');
      nav(user.role === 'admin' ? '/admin' : '/member');
    } catch (err) {
      setAlert({ type: 'error', msg: err.response?.data?.message || err.message });
      setCaptchaVerified(false);
      setResetCaptcha(prev => !prev); // ভুল হলে ক্যাপচা রিসেট
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <style>{`
        :root {
          --app-green: #0F3D2E; 
          --app-gold: #D4AF37;  
          --app-bg: #F4F9F4;    
        }

        /* Hide global navbar & footer on mobile */
        @media (max-width: 768px) {
          .navbar, footer { display: none !important; }
          .app-container { padding-top: 0 !important; padding-bottom: 0 !important; }
          body { background: var(--app-bg); }
        }

        /* === Mobile App Wrapper === */
        .mobile-app-shell {
          display: flex; flex-direction: column; height: 100dvh; max-width: 600px;
          margin: 0 auto; background: var(--app-bg);
          box-shadow: 0 0 50px rgba(0,0,0,0.1); font-family: 'Hind Siliguri', sans-serif;
          position: relative; overflow: hidden;
        }

        @media (min-width: 601px) {
          .mobile-app-shell { margin: 20px auto; height: 90vh; border-radius: 30px; }
        }

        /* Fixed Top App Bar */
        .app-top-bar {
          display: flex; align-items: center; justify-content: space-between;
          padding: 15px 20px; background: rgba(15, 61, 46, 0.95);
          backdrop-filter: blur(10px); color: white;
          border-bottom: 2px solid var(--app-gold); z-index: 10;
        }
        .app-back-btn {
          background: rgba(255,255,255,0.1); border: 1px solid rgba(255,255,255,0.2); 
          width: 40px; height: 40px; border-radius: 50%; display: flex; align-items: center; 
          justify-content: center; cursor: pointer; color: white; transition: all 0.2s;
        }
        .app-back-btn:active { transform: scale(0.92); background: rgba(255,255,255,0.3); }
        .app-title { font-size: 1.1rem; font-weight: 700; margin: 0; letter-spacing: -0.5px; }
        .app-top-bar .spacer { width: 40px; } /* For flexbox centering */

        /* Form Body */
        form.app-body { flex: 1; display: flex; flex-direction: column; overflow: hidden; }
        .app-content { flex: 1; overflow-y: auto; padding: 25px 24px 60px 24px; -webkit-overflow-scrolling: touch; }

        .gradient-title { 
          font-size: 1.9rem; font-weight: 900; text-align: center; margin-bottom: 6px;
          background: linear-gradient(135deg, var(--app-green), #B45309);
          -webkit-background-clip: text; -webkit-text-fill-color: transparent;
          background-clip: text; letter-spacing: -1px;
        }
        .subtitle { text-align: center; color: #64748b; font-size: 0.95rem; margin-bottom: 28px; font-weight: 500; }

        /* === Inputs & Floating Labels === */
        .form-stack { display: flex; flex-direction: column; gap: 22px; margin-top: 15px; }
        .form-group { position: relative; }

        .form-group > label { 
          position: absolute; top: 17px; left: 52px; color: #94a3b8; font-size: 0.95rem; font-weight: 500;
          pointer-events: none; transition: all 0.25s ease; z-index: 2;
        }
        
        .input-icon-wrapper input:focus ~ label,
        .input-icon-wrapper input:not(:placeholder-shown) ~ label {
          top: -10px; left: 44px; font-size: 0.75rem; font-weight: 800;
          color: var(--app-green); background: #fff; border-radius: 4px; padding: 0 6px; box-shadow: 0 2px 5px rgba(0,0,0,0.05);
        }

        .input-icon-badge {
          position: absolute; top: 12px; left: 12px; width: 34px; height: 34px;
          background: #E8F5E9; border-radius: 10px; 
          display: flex; align-items: center; justify-content: center; color: var(--app-green); 
          z-index: 2; transition: all 0.3s; box-shadow: 0 2px 5px rgba(0,0,0,0.05);
        }
        .input-icon-wrapper:focus-within .input-icon-badge {
          background: var(--app-green); color: white;
          transform: scale(1.05); box-shadow: 0 4px 10px rgba(15, 61, 46, 0.3);
        }

        .input-icon-wrapper { position: relative; width: 100%; }

        .input-icon-wrapper input { 
          padding: 17px 48px 17px 56px !important; border-radius: 16px; background: #fff !important;
          border: 1.5px solid #e2e8f0; color: #1E293B !important;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1); 
          font-family: inherit; font-size: 1rem; width: 100%; font-weight: 600;
          -webkit-appearance: none; box-shadow: 0 4px 12px rgba(0,0,0,0.02);
        }

        .input-icon-wrapper input:focus {
          background: #fff !important; border-color: var(--app-gold);
          box-shadow: 0 0 0 4px rgba(212, 175, 55, 0.15), 0 10px 25px rgba(212, 175, 55, 0.1); 
          outline: none; transform: translateY(-2px);
        }

        /* Fix Autofill Background Bug */
        .input-icon-wrapper input:-webkit-autofill,
        .input-icon-wrapper input:-webkit-autofill:hover, 
        .input-icon-wrapper input:-webkit-autofill:focus {
          -webkit-box-shadow: 0 0 0px 1000px #fff inset !important;
          transition: background-color 5000s ease-in-out 0s;
          -webkit-text-fill-color: #1E293B !important;
        }

        .pwd-toggle {
          position: absolute; right: 12px; top: 50%; transform: translateY(-50%); 
          background: #F1F5F9; border: none; 
          width: 36px; height: 36px; border-radius: 10px; color: #64748b; cursor: pointer; 
          z-index: 2; display: flex; align-items: center; justify-content: center; transition: all 0.2s;
        }
        .pwd-toggle:active { background: #E2E8F0; transform: translateY(-50%) scale(0.92); }

        /* === Slider CAPTCHA (Updated Theme) === */
        .slider-captcha-wrapper {
          margin: 12px 0 24px 0; padding: 4px; background: #fff; border-radius: 16px;
          border: 2px solid #e2e8f0; transition: all 0.3s; box-shadow: 0 4px 15px rgba(0,0,0,0.03);
        }
        .slider-captcha-wrapper.verified { border-color: var(--app-green); background: #F0FDF4; box-shadow: 0 0 20px rgba(15, 61, 46, 0.15); }
        
        .slider-track {
          position: relative; height: 52px; background: #F8FAFC;
          border-radius: 12px; overflow: hidden; display: flex; align-items: center; justify-content: center;
        }
        .slider-fill {
          position: absolute; top: 0; left: 0; bottom: 0;
          background: linear-gradient(90deg, rgba(212, 175, 55, 0.3), rgba(212, 175, 55, 0.7));
          border-radius: 12px; transition: width 0.1s linear;
        }
        .slider-text {
          position: relative; z-index: 1; color: #64748b; font-size: 0.95rem; font-weight: 700;
          user-select: none; pointer-events: none; letter-spacing: 0.5px;
        }
        .verified .slider-text { color: var(--app-green); font-weight: 800; }
        .verified .slider-fill { background: linear-gradient(90deg, rgba(15, 61, 46, 0.2), rgba(15, 61, 46, 0.6)); }
        
        .slider-handle {
          position: absolute; top: 4px; width: 44px; height: 44px;
          background: linear-gradient(135deg, #fff, #f1f5f9); border-radius: 10px; 
          display: flex; align-items: center; justify-content: center;
          color: var(--app-gold); cursor: grab; box-shadow: 0 4px 12px rgba(0,0,0,0.15);
          z-index: 2; transition: background 0.2s, color 0.2s; touch-action: none; 
        }
        .verified .slider-handle { 
          background: var(--app-green); color: #fff; cursor: default;
          box-shadow: 0 4px 12px rgba(15, 61, 46, 0.4);
        }

        /* Sticky Bottom Bar */
        .sticky-bottom-bar {
          padding: 15px 24px calc(15px + env(safe-area-inset-bottom)) 24px; 
          background: rgba(244, 249, 244, 0.95);
          backdrop-filter: blur(15px); border-top: 1px solid rgba(0,0,0,0.05); z-index: 100;
        }

        .btn-shimmer {
          position: relative; background: linear-gradient(135deg, var(--app-green), #1A5B46);
          color: #fff; font-weight: 800; font-size: 1.1rem; padding: 16px 20px;
          border-radius: 16px; border: none; cursor: pointer; overflow: hidden;
          transition: all 0.2s ease; box-shadow: 0 10px 25px rgba(15, 61, 46, 0.3);
          display: flex; align-items: center; justify-content: center; gap: 10px;
          width: 100%; letter-spacing: 0.5px; 
        }
        
        .btn-shimmer:active:not(:disabled) { transform: scale(0.97); }
        .btn-shimmer::after {
          content: ''; position: absolute; top: 0; left: -100%; width: 50%; height: 100%;
          background: linear-gradient(to right, rgba(255,255,255,0) 0%, rgba(255,255,255,0.2) 50%, rgba(255,255,255,0) 100%);
          transform: skewX(-25deg); animation: shimmer 3s infinite;
        }
        @keyframes shimmer { 0% { left: -100%; } 20% { left: 200%; } 100% { left: 200%; } }
      `}</style>

      <div className="mobile-app-shell">
        {/* Top App Bar */}
        <div className="app-top-bar">
          <button className="app-back-btn" onClick={() => nav('/')} type="button">
            <Icon name="chevron-left" size={22} />
          </button>
          <h1 className="app-title">লগইন</h1>
          <div className="spacer"></div>
        </div>

        <form onSubmit={submit} className="app-body">
          
          <div className="app-content">
            <div className="gradient-title">Welcome Back</div>
            <div className="subtitle">আপনার অ্যাকাউন্টে লগইন করুন</div>
            
            {alert && <div style={{ marginBottom: 20 }}><Alert type={alert.type}>{alert.msg}</Alert></div>}
            
            <div className="form-stack">
              {/* Email Input */}
              <div className="form-group">
                <div className="input-icon-wrapper">
                  <div className="input-icon-badge"><Icon name="mail" size={18} /></div>
                  <input 
                    type="email" 
                    inputMode="email" 
                    name="email" 
                    placeholder=" " 
                    value={form.email} 
                    onChange={ch} 
                    autoComplete="email"
                    required 
                  />
                  <label>ইমেইল *</label>
                </div>
              </div>

              {/* Password Input */}
              <div className="form-group">
                <div className="input-icon-wrapper">
                  <div className="input-icon-badge"><Icon name="lock" size={18} /></div>
                  <input 
                    type={showPassword ? "text" : "password"} 
                    name="password" 
                    placeholder=" " 
                    value={form.password} 
                    onChange={ch} 
                    autoComplete="current-password"
                    required 
                    minLength={6} 
                  />
                  <label>পাসওয়ার্ড *</label>
                  <button type="button" className="pwd-toggle" onClick={() => setShowPassword(!showPassword)}>
                    <Icon name={showPassword ? "eye-off" : "eye"} size={18} />
                  </button>
                </div>
              </div>
            </div>

            {/* Captcha */}
            <div style={{ marginTop: '24px' }}>
              <label className="icon-inline" style={{ color: '#475569', marginBottom: '10px', fontWeight: '700', fontSize: '0.9rem' }}>
                <Icon name="shield" size={18} color="var(--app-green)" /> বট প্রোটেক্টর
              </label>
              <SliderCaptcha onVerify={setCaptchaVerified} reset={resetCaptcha} />
            </div>

            {/* Registration Link */}
            <div style={{ textAlign: 'center', marginTop: '10px', marginBottom: '30px' }}>
              <p style={{ color: '#64748b', fontSize: '0.9rem', fontWeight: '500' }}>
                নতুন সদস্য? <Link to="/membership" style={{ color: 'var(--app-green)', fontWeight: '800', textDecoration: 'none' }}>রেজিস্ট্রেশন করুন</Link>
              </p>
            </div>
          </div>

          {/* Bottom Submit Bar */}
          <div className="sticky-bottom-bar">
            <button type="submit" className="btn-shimmer" disabled={loading}>
              <Icon name="log-in" size={20} />
              {loading ? 'অপেক্ষারত...' : 'লগইন করুন'}
            </button>
          </div>
        </form>

      </div>
    </>
  );
}