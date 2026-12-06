export default function Skeleton({ variant = 'text', width, height, className = '' }) {
  // ডিফল্ট height সেট করা (ভেরিয়েন্ট অনুযায়ী)
  const defaultHeights = {
    text: '14px',
    title: '24px',
    card: '200px',
    avatar: '48px',
    image: '160px',
    'list-item': '80px',
  };

  const finalHeight = height || defaultHeights[variant] || '14px';
  
  // টেক্সট ও টাইটেলের ডিফল্ট উইডথ ১০০%
  const finalWidth = width || (variant === 'text' || variant === 'title' ? '100%' : undefined);

  // common style
  const baseStyle = {
    width: finalWidth,
    height: finalHeight,
    borderRadius: variant === 'avatar' ? '50%' : undefined,
    flexShrink: 0,
  };

  // ভেরিয়েন্ট অনুযায়ী ক্লাস ও স্টাইল
  const variantClasses = {
    text: 'skeleton skeleton-text',
    title: 'skeleton skeleton-title',
    card: 'skeleton skeleton-card',
    avatar: 'skeleton skeleton-avatar',
    image: 'skeleton skeleton-image',
    'list-item': 'skeleton skeleton-list-item',
  };

  const baseClass = variantClasses[variant] || 'skeleton skeleton-text';

  return (
    <div 
      className={`${baseClass} ${className}`} 
      style={baseStyle}
      aria-busy="true"  // স্ক্রিন রিডারের জন্য অ্যাক্সেসিবিলিটি
      aria-live="polite"
    />
  );
}