import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import Stats from './components/Stats/Stats';
import Classes from './components/Classes/Classes';
import BMI from './components/BMI/BMI';
import Trainers from './components/Trainers/Trainers';
import Purchase from './components/Purchase/Purchase';
import Reviews from './components/Reviews/Reviews';
import Contact from './components/Contact/Contact';
import Footer from './components/Footer/Footer';
import CartNotification from './components/CartNotification';

function App() {
  const [showCartNotification, setShowCartNotification] = useState(false);
  const [navbarScrolled, setNavbarScrolled] = useState(false);

  // Scroll event handler for navbar background
  useEffect(() => {
    const handleScroll = () => {
      setNavbarScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Cart notification handler
  const handleAddToCart = () => {
    setShowCartNotification(true);
    setTimeout(() => {
      setShowCartNotification(false);
    }, 3000);
  };

  return (
    <div className="App">
      <CartNotification show={showCartNotification} />
      <Navbar scrolled={navbarScrolled} />
      <Hero />
      <Stats />
      <Classes />
      <BMI />
      <Trainers />
      <Purchase onAddToCart={handleAddToCart} />
      <Reviews />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
