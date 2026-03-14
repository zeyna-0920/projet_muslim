import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';


import NavigationBar from './components/NavigationBar';
import Hero from './components/Hero';
import MainContainer from './components/MainContainer';
import Footer from './components/Footer';
import Connexion from './pages/Connexion';
import Inscription from './pages/inscription';


// Composant pour regrouper la vue d'accueil
const Home = () => (
  <>
    <Hero />
    <MainContainer />
  </>
);



function App() {

  return  (
    <BrowserRouter>
    
    <div style={{ backgroundColor: '#f8f9fa', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <NavigationBar />
      
      <div style={{ flex: 1 }}></div>
  
      <Routes>
      <Route path="/" element={<Home />} />
        <Route path="/Connexion" element={<Connexion />} />
       <Route path="/Inscription" element={<Inscription />} />
      </Routes>
      
    </div>
    <Footer />
    </BrowserRouter>
  

    
  );
}

export default App;