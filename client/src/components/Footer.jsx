import React, { useState } from 'react';
import { Send, MapPin, Phone, Mail, Loader2, Check } from 'lucide-react';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState({ type: '', message: '' });

  const handleSubscribe = async (e) => {
    e.preventDefault();
    if (!email) {
      setStatus({ type: 'error', message: 'Please enter your email.' });
      return;
    }

    setLoading(true);
    setStatus({ type: '', message: '' });

    try {
      const apiBase = import.meta.env.DEV ? 'http://localhost:5000/api' : '/api';
      const res = await fetch(`${apiBase}/newsletter`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email })
      });

      const data = await res.json();

      if (res.ok && data.success) {
        setStatus({ type: 'success', message: data.message });
        setEmail('');
      } else {
        setStatus({ type: 'error', message: data.message || 'Subscription failed.' });
      }
    } catch (err) {
      console.error('Error subscribing:', err);
      setStatus({ type: 'error', message: 'Unable to connect to the server.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <footer className="bg-[#081F1A] text-white py-20 px-6 border-t border-white/10 relative z-10">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-16">
        
        {/* Brand block */}
        <div>
          <div className="flex flex-col leading-none mb-6">
            <span className="font-display text-2xl tracking-widest text-white">INSIGHT</span>
            <span className="text-[10px] text-primary uppercase tracking-[0.3em] font-semibold">BY HARSH</span>
          </div>
          <p className="text-white/60 text-sm leading-relaxed max-w-xs">
            The leading hospitality investment advisory in Central India, specializing in government policy maximization and luxury asset creation.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-display text-lg mb-6 tracking-wide text-primary">Quick Links</h4>
          <ul className="space-y-3.5 text-xs text-white/75 uppercase tracking-wider">
            <li>
              <a href="#" className="hover:text-primary transition-colors duration-200">Home</a>
            </li>
            <li>
              <a href="#about" className="hover:text-primary transition-colors duration-200">About Our Firm</a>
            </li>
            <li>
              <a href="#opportunities" className="hover:text-primary transition-colors duration-200">Current Opportunities</a>
            </li>
            <li>
              <a href="#solutions" className="hover:text-primary transition-colors duration-200">Advisory Services</a>
            </li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h4 className="font-display text-lg mb-6 tracking-wide text-primary">Contact Info</h4>
          <ul className="space-y-4 text-sm text-white/70">
            <li className="flex items-start space-x-3">
              <MapPin className="w-4 h-4 text-primary mt-1 flex-shrink-0" />
              <span>Sector 3, Arera Colony, Bhopal, MP</span>
            </li>
            <li className="flex items-center space-x-3">
              <Phone className="w-4 h-4 text-primary flex-shrink-0" />
              <span>+91 99887 76655</span>
            </li>
            <li className="flex items-center space-x-3">
              <Mail className="w-4 h-4 text-primary flex-shrink-0" />
              <span>connect@insightbyharsh.com</span>
            </li>
          </ul>
        </div>

        {/* Newsletter Signup */}
        <div>
          <h4 className="font-display text-lg mb-6 tracking-wide text-primary">Newsletter</h4>
          <p className="text-sm text-white/60 mb-5 leading-relaxed">
            Stay updated on the latest MP Tourism policy updates and subsidies changes.
          </p>
          
          <form onSubmit={handleSubscribe} className="relative flex flex-col">
            <div className="flex border-b border-primary/40 focus-within:border-primary transition-colors duration-300">
              <input
                type="email"
                placeholder="Email Address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-transparent border-none text-white text-xs px-3 py-3 w-full focus:ring-0 focus:outline-none placeholder-white/40"
                required
              />
              <button 
                type="submit"
                disabled={loading}
                className="bg-primary text-brand-dark px-4.5 hover:bg-white hover:text-brand-dark transition-colors duration-300 flex items-center justify-center disabled:opacity-50"
              >
                {loading ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  <Send className="w-3.5 h-3.5" />
                )}
              </button>
            </div>

            {status.message && (
              <p className={`text-[10px] mt-2 font-medium tracking-wide ${
                status.type === 'success' ? 'text-primary' : 'text-red-400'
              }`}>
                {status.message}
              </p>
            )}
          </form>
        </div>

      </div>

      {/* Copyright row */}
      <div className="max-w-7xl mx-auto mt-20 pt-10 border-t border-white/10 flex flex-col md:flex-row justify-between items-center text-[10px] text-white/40 uppercase tracking-widest">
        <p className="">© 2024 Insight By Harsh. All Rights Reserved.</p>
        <div className="flex space-x-8 mt-4 md:mt-0">
          <a href="#" className="hover:text-primary transition-colors duration-200">Privacy Policy</a>
          <a href="#" className="hover:text-primary transition-colors duration-200">Terms of Use</a>
        </div>
      </div>
    </footer>
  );
}
