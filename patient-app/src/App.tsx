// src/App.tsx
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Signup from './pages/Signup.tsx';
import Otp from './pages/Otp.tsx'
import Login from './pages/Login.tsx';
import Home from './pages/Home.tsx';
import React from "react";
import Suggestion from './pages/Suggestion.tsx';
import Profile from './pages/Profile.tsx';
import Emergency from './pages/Emergency.tsx';
import HospitalDetail from './pages/HospitalDetail.tsx';
import AiAssistant from './pages/AiAssistant.tsx';
import AmbulanceBooking from './pages/AmbulanceBooking.tsx';
import Insurance from './pages/Insurance.tsx';

const App: React.FC = () => {
  return (
    <Router>
      <Routes>
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route path="/otp" element={<Otp />} />
        <Route path="/home" element={<Home />} />
         <Route path="/hospital/:id" element={<HospitalDetail />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/hospital" element={<Emergency />} />
        <Route path="/suggestion" element={<Suggestion />} />
        <Route path="/AiAssistant" element={<AiAssistant/>} />
        <Route path="/insurance" element={<Insurance/>} />
        <Route path="/AmbulanceBooking" element={<AmbulanceBooking/>} />
        <Route path="*" element={<Login />} />
      </Routes>
    </Router>
  );
};

export default App;
