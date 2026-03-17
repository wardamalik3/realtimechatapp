import React from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';
import { BrowserRouter } from 'react-router-dom';
import { AuthProvider } from '../context/AuthContext.jsx';
import { ChatProvider } from '../context/ChatContext.jsx';
import { ThemeProvider } from '../context/ThemeContext.jsx';

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
     <AuthProvider>
       <ChatProvider>
         <ThemeProvider>
           <App />
         </ThemeProvider>
       </ChatProvider> 
      </AuthProvider>
    </BrowserRouter>
  </React.StrictMode>
);
