import React from 'react'
import { BrowserRouter } from "react-router-dom";
import './App.css'
import Profile from './components/Profile.jsx'
import Meeting from './components/Meeting.jsx'
import Sidebar from './components/Sidebar.jsx'
import Schedule from './components/Schedule.jsx';

function App() {
  return (
    <BrowserRouter>

      <div
        className='bg-[url("https://plus.unsplash.com/premium_photo-1672940671025-113a634f83d1?q=80&w=2670&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D")] bg-cover bg-center h-screen flex'
      >
        <Sidebar />
        <div className="flex-1">
          <Profile />
          <Meeting />
          <Schedule/> 
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;
