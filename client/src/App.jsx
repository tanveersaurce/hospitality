import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TrustFeatures from './components/TrustFeatures';
import Partner from './components/Partner';
import About from './components/About';
import Opportunities from './components/Opportunities';
import Solutions from './components/Solutions';
import VideoSection from './components/VideoSection';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';

function App() {
  const [prefilledMessage, setPrefilledMessage] = useState('');

  const handleEnquireTrigger = (opportunityTitle) => {
    setPrefilledMessage(opportunityTitle);
    // Smooth scroll to the contact form
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleClearPrefill = () => {
    setPrefilledMessage('');
  };

  return (
    <div className="bg-white min-h-screen text-slate-800 select-none selection:bg-primary selection:text-brand-dark">
      {/* Dynamic Nav */}
      <Navbar />

      {/* Hero Header */}
      <Hero />

      {/* Trust Badging Cards */}
      <TrustFeatures />

      {/* Partner Section */}
      <Partner />

      {/* About Narrative Section */}
      <About />

      {/* Dynamic Opportunities Slider */}
      <Opportunities onEnquire={handleEnquireTrigger} />

      {/* Services Advisory Solutions */}
      <Solutions />

      {/* video presentation section */}
      <VideoSection />

      {/* Contact enquiry section */}
      <ContactForm 
        prefilledMessage={prefilledMessage} 
        clearPrefill={handleClearPrefill} 
      />

      {/* footer section */}
      <Footer />
    </div>
  );
}

export default App;
