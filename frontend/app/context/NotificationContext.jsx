"use client";

import React, { createContext, useContext, useState } from 'react';

const NotificationContext = createContext();

export const NotificationProvider = ({ children }) => {
  const [notification, setNotification] = useState(null);

  const showNotification = (message, image = null) => {
    setNotification({ message, image });
    setTimeout(() => setNotification(null), 3000);
  };

  const clearNotification = () => setNotification(null);

  return (
    <NotificationContext.Provider value={{ 
      notification, 
      showNotification, 
      clearNotification 
    }}>
      {children}
    </NotificationContext.Provider>
  );
};

export const useNotification = () => useContext(NotificationContext);
