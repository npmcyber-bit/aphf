import { createContext, useContext, useState, useCallback } from 'react';
import Icon from './Icon';

const ToastContext = createContext(null);

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const addToast = useCallback((message, type = 'info', duration = 4000) => {
    const id = Date.now() + Math.random();
    setToasts(prev => [...prev, { id, message, type }]);
    
    setTimeout(() => {
      setToasts(prev => prev.map(t => (t.id === id ? { ...t, removing: true } : t)));
      setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), 300); // 300ms for animation
    }, duration);
  }, []);

  const removeToast = (id) => {
    setToasts(prev => prev.map(t => (t.id === id ? { ...t, removing: true } : t)));
    setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), 300);
  };

  // নতুন আইকন ম্যাপিং (warning এর জন্য alert-triangle)
  const icons = {
    success: <Icon name="check-circle" size={20} />,
    error: <Icon name="x-circle" size={20} />,
    warning: <Icon name="alert-triangle" size={20} />,
    info: <Icon name="info" size={20} />,
  };

  // টাইপ অনুযায়ী কালার (অ্যাপ থিমের সাথে মিলিয়ে)
  const typeColors = {
    success: '#16a34a',
    error: '#dc2626',
    warning: '#f59e0b',
    info: '#0F3D2E', // Deep Green
  };

  return (
    <ToastContext.Provider value={{ toast: addToast }}>
      {children}
      <div className="toast-container" aria-live="polite">
        {toasts.map(t => (
          <div 
            key={t.id} 
            className={`toast toast-${t.type} ${t.removing ? 'removing' : ''}`}
            role="alert"
            style={{
              borderLeftColor: typeColors[t.type] || typeColors.info,
              borderLeftWidth: '5px'
            }}
          >
            <span 
              className="toast-icon" 
              style={{ color: typeColors[t.type] || typeColors.info, display: 'flex', alignItems: 'center' }}
            >
              {icons[t.type]}
            </span>
            <span style={{ flex: 1, fontSize: '0.95rem', fontWeight: 600, color: '#1E293B' }}>
              {t.message}
            </span>
            <button className="toast-close" onClick={() => removeToast(t.id)} aria-label="close">
              <Icon name="x" size={18} />
            </button>
          </div>
        ))}
      </div>

      {/* Toast CSS (Localized for perfect animation control) */}
      <style>{`
        .toast-container {
          position: fixed;
          top: 85px; /* Navbar/Top bar এর নিচে */
          right: 20px;
          z-index: 9999;
          display: flex;
          flex-direction: column;
          gap: 10px;
          max-width: 380px;
          width: calc(100% - 40px);
          pointer-events: none; /* যাতে পেছনের কন্টেন্ট ক্লিক করা যায় */
        }

        @media (max-width: 768px) {
          .toast-container {
            top: 80px;
            right: 15px;
            left: 15px;
            width: auto;
            max-width: none;
          }
        }

        .toast {
          pointer-events: auto; /* টোস্টের বাটন ক্লিক করার জন্য */
          background: rgba(255, 255, 255, 0.98);
          backdrop-filter: blur(10px);
          padding: 14px 16px;
          border-radius: 12px;
          box-shadow: 0 8px 30px rgba(0,0,0,0.12);
          display: flex;
          align-items: center;
          gap: 12px;
          animation: toastSlideIn 0.3s cubic-bezier(0.4, 0, 0.2, 1) forwards;
        }

        .toast.removing {
          animation: toastSlideOut 0.3s cubic-bezier(0.4, 0, 0.2, 1) forwards;
        }

        .toast-close {
          background: #F1F5F9;
          border: none;
          width: 28px;
          height: 28px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          color: #64748B;
          transition: all 0.2s;
        }

        .toast-close:active {
          background: #E2E8F0;
          transform: scale(0.9);
        }

        @keyframes toastSlideIn {
          from { opacity: 0; transform: translateX(50px) scale(0.9); }
          to { opacity: 1; transform: translateX(0) scale(1); }
        }

        @keyframes toastSlideOut {
          from { opacity: 1; transform: translateX(0) scale(1); }
          to { opacity: 0; transform: translateX(50px) scale(0.9); }
        }
      `}</style>
    </ToastContext.Provider>
  );
}

export const useToast = () => {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error('useToast must be inside ToastProvider');
  return ctx.toast;
};