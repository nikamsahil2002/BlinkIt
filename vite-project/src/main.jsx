import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import router from './routes/index.jsx'
import { RouterProvider } from 'react-router-dom'

import axios from 'axios';
import { AuthProvider } from './context/AuthContext.jsx'
import { Toaster } from 'react-hot-toast'

axios.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  }
);

axios.interceptors.response.use(
  (response) => {
    return response;
  }
);

createRoot(document.getElementById('root')).render(
  <AuthProvider>
    <StrictMode>
      <RouterProvider router={router} />
      <Toaster position="top-right" />
    </StrictMode>
  </AuthProvider>
)
