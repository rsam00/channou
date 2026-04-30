import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import CreateSong from './pages/CreateSong';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import SongView from './pages/SongView';

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/create" element={<CreateSong />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/song/:id" element={<SongView />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;
