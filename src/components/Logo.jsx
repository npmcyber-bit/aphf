import { useState } from 'react';

export default function Logo({ size = 48, className = "" }) {
  const [imgError, setImgError] = useState(false);

  // যদি ছবি লোড না হয়, তবে ফলব্যাক হিসেবে ব্র্যান্ডের রঙের একটি বৃত্ত দেখাবে
  if (imgError) {
    return (
      <div
        className={className}
        style={{
          width: size,
          height: size,
          borderRadius: '50%',
          background: '#0F3D2E', // Deep Green
          color: '#D4AF37',      // Gold
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontWeight: '900',
          fontSize: size * 0.35,
          boxShadow: '0 4px 10px rgba(0,0,0,0.1)'
        }}
      >
        হি.ফু.
      </div>
    );
  }

  return (
    <img
      src="/logo.webp"
      alt="আবিদর পাড়া হিলফুল ফুজুল লোগো"
      width={size}
      height={size}
      className={className}
      loading="lazy" // মোবাইলে দ্রুত লোড হওয়ার জন্য
      onError={() => setImgError(true)} // ছবি না পাওয়া গেলে ফলব্যাক চালু হবে
      style={{
        objectFit: 'contain',
        borderRadius: '50%',
        background: '#fff',
        padding: '2px', // লোগোর চারপাশে হালকা ফাঁকা জায়গা, যাতে বর্ডারের সাথে লেগে না যায়
      }}
    />
  );
}