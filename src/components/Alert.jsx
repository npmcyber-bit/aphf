import Icon from './Icon';

export default function Alert({ type = 'info', children }) {
  if (!children) return null;

  // টাইপ অনুযায়ী আইকন সিলেক্ট করা
  const iconMap = {
    success: 'check-circle',
    error: 'x-circle',
    warning: 'alert-triangle',
    info: 'info'
  };

  return (
    <div 
      className={`alert alert-${type}`} 
      role="alert" 
      style={{ animation: 'fadeIn 0.3s ease-out' }}
    >
      <Icon name={iconMap[type] || 'info'} size={20} style={{ flexShrink: 0 }} />
      <div style={{ flex: 1 }}>{children}</div>
    </div>
  );
}