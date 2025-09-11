import { useEffect, useState } from 'react';
import { CheckCircle, AlertCircle, X, Clock } from 'lucide-react';
import './NotificationToast.css';

const NotificationToast = ({ notification, onClose }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
    const timer = setTimeout(() => {
      setIsVisible(false);
      setTimeout(onClose, 300);
    }, notification.duration || 5000);

    return () => clearTimeout(timer);
  }, [notification, onClose]);

  const getIcon = () => {
    switch (notification.type) {
      case 'success':
        return <CheckCircle className="toast-icon success" />;
      case 'warning':
        return <Clock className="toast-icon warning" />;
      case 'error':
        return <AlertCircle className="toast-icon error" />;
      default:
        return <AlertCircle className="toast-icon info" />;
    }
  };

  return (
    <div className={`notification-toast ${notification.type} ${isVisible ? 'visible' : ''}`}>
      {getIcon()}
      <div className="toast-content">
        <div className="toast-title">{notification.title}</div>
        <div className="toast-message">{notification.message}</div>
      </div>
      <button className="toast-close" onClick={() => setIsVisible(false)}>
        <X size={16} />
      </button>
    </div>
  );
};

export default NotificationToast;