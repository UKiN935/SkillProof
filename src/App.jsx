import React from 'react';
import { HashRouter } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { ToastProvider } from './components/common/Toast';
import { NotificationProvider } from './context/NotificationContext';
import { AppDataProvider } from './context/AppDataContext';
import { AuthDemoProvider } from './context/AuthDemoContext';
import { AppRoutes } from './app/router';

export function App() {
  return (
    <ThemeProvider>
      <ToastProvider>
        <NotificationProvider>
          <AppDataProvider>
            <AuthDemoProvider>
              <HashRouter>
                <AppRoutes />
              </HashRouter>
            </AuthDemoProvider>
          </AppDataProvider>
        </NotificationProvider>
      </ToastProvider>
    </ThemeProvider>
  );
}

export default App;
