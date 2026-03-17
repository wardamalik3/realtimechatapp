import React from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import ProfilePage from './pages/ProfilePage';
import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import {Toaster} from 'react-hot-toast'


const App = () => {
  
  const {authUser} =useContext(AuthContext)
  return (
    <div className="bg-gradient-to-br from-indigo-200 via-blue-50 to-purple-200 dark:from-slate-900 dark:via-slate-900 dark:to-slate-900 min-h-screen text-gray-900 dark:text-gray-100 font-outfit transition-colors duration-300">
      <Toaster/> 
      <Routes>
        <Route 
          path='/' 
          element={authUser ? <HomePage /> : <Navigate to="/login" />} 
        />

        <Route 
          path='/login' 
          element={!authUser ? <LoginPage /> : <Navigate to="/" />} 
        />

        <Route 
          path='/profile' 
          element={authUser ? <ProfilePage /> : <Navigate to="/login" />} 
        />
      </Routes>
    </div>
  );
};

export default App;



