import React, { Suspense } from 'react';
import { BrowserRouter } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { ThemeProvider } from './context/ThemeContext';
import { AuthProvider } from './context/AuthContext';
import { WebSocketProvider } from './context/WebSocketContext';
import { AppRoutes } from './AppRoutes';
import { LinearProgress, Box } from '@mui/material';

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <WebSocketProvider>
          <BrowserRouter>
            <Toaster
              position="top-right"
              toastOptions={{
                duration: 4000,
                style: {
                  borderRadius: '12px',
                  background: '#fff',
                  color: '#1a202c',
                },
                success: {
                  iconTheme: {
                    primary: '#48bb78',
                    secondary: '#fff',
                  },
                },
                error: {
                  iconTheme: {
                    primary: '#f56565',
                    secondary: '#fff',
                  },
                },
              }}
            />
            <Suspense
              fallback={
                <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
                  <LinearProgress sx={{ width: 300 }} />
                </Box>
              }
            >
              <AppRoutes />
            </Suspense>
          </BrowserRouter>
        </WebSocketProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;