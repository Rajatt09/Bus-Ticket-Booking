import { createContext, useContext, useState } from 'react';
import NotificationToast from '../components/NotificationToast';

const NotificationContext = createContext();

export const useNotification = () => {
  const context = useContext(NotificationContext);
  if (!context) {
    throw new Error('useNotification must be used within NotificationProvider');
  }
  return context;
};

export const NotificationProvider = ({ children }) => {
  const [notifications, setNotifications] = useState([]);

  const addNotification = (notification) => {
    const id = Date.now();
    const newNotification = { ...notification, id };
    setNotifications(prev => [...prev, newNotification]);
  };

  const removeNotification = (id) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  const showSuccess = (title, message) => {
    addNotification({ type: 'success', title, message });
  };

  const showError = (title, message) => {
    addNotification({ type: 'error', title, message });
  };

  const showWarning = (title, message) => {
    addNotification({ type: 'warning', title, message });
  };

  const showInfo = (title, message) => {
    addNotification({ type: 'info', title, message });
  };

  return (
    <NotificationContext.Provider value={{
      addNotification,
      showSuccess,
      showError,
      showWarning,
      showInfo
    }}>
      {children}
      <div className="notification-container">
        {notifications.map(notification => (
          <NotificationToast
            key={notification.id}
            notification={notification}
            onClose={() => removeNotification(notification.id)}
          />
        ))}
      </div>
    </NotificationContext.Provider>
  );
};