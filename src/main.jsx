import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { SongProvider } from './context/SongContext';
import App from './App.jsx';
import './index.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>
      <SongProvider>
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </SongProvider>
    </AuthProvider>
  </StrictMode>,
);
