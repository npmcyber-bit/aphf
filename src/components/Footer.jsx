import { Link } from 'react-router-dom';
import Icon from './Icon';
import Logo from './Logo';

export default function Footer() {
  return (
    <footer>
      <div className="footer-grid">
        {/* Brand Column */}
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
            <div style={{ background: '#fff', borderRadius: '50%', padding: '4px' }}>
              <Logo size={44} />
            </div>
            <div>
              <h4 style={{ marginBottom: 2, fontSize: '1.2rem', color: '#fff' }}>আবিদর পাড়া হিলফুল ফুজুল</h4>
              <span style={{ fontSize: '0.8rem', color: 'var(--gold)' }}>জাতীয় শিশু-কিশোর সংগঠন</span>
            </div>
          </div>
          <p style={{ lineHeight: 1.8 }}>
            ডাবলমুরিং জোন<br />
            চট্টগ্রাম, বাংলাদেশ
          </p>
        </div>

        {/* Quick Links Column */}
        <div>
          <h4>দ্রুত লিংক</h4>
          <Link to="/about">আমাদের সম্পর্কে</Link>
          <Link to="/activities">কার্যক্রম</Link>
          <Link to="/gallery">গ্যালারি</Link>
          <Link to="/membership">সদস্যপদ</Link>
        </div>

        {/* Contact Column */}
        <div>
          <h4>যোগাযোগ</h4>
          <p className="icon-inline"><Icon name="map-pin" size={16} /> আগ্রাবাদ, চট্টগ্রাম</p>
          <a href="mailto:info@hilfulfujul.org" className="icon-inline" style={{ marginBottom: '12px' }}>
            <Icon name="mail" size={16} /> info@hilfulfujul.org
          </a>
          <a href="tel:+8801XXXXXXXXX" className="icon-inline">
            <Icon name="phone" size={16} /> +880 1XXX-XXXXXX
          </a>
        </div>

        {/* Social Column */}
        <div>
          <h4>সোশ্যাল মিডিয়া</h4>
          <a 
            href="https://facebook.com" 
            target="_blank" 
            rel="noreferrer" 
            className="icon-inline" 
            style={{ marginBottom: '12px', transition: 'color 0.2s' }}
          >
            <Icon name="facebook" size={16} /> Facebook Page
          </a>
          <a 
            href="https://instagram.com" 
            target="_blank" 
            rel="noreferrer" 
            className="icon-inline"
            style={{ transition: 'color 0.2s' }}
          >
            <Icon name="instagram" size={16} /> @hilfulfujul
          </a>
        </div>
      </div>

      {/* Copyright */}
      <div className="footer-bottom">
        © {new Date().getFullYear()} আবিদর পাড়া হিলফুল ফুজুল, ডাবলমুরিং জোন। সর্বস্বত্ব সংরক্ষিত।
      </div>
    </footer>
  );
}