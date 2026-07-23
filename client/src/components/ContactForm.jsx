import React, { useState, useEffect, useRef } from 'react';
import { Mail, Phone, MapPin, Send, Loader2, CheckCircle, AlertCircle } from 'lucide-react';
import gsap from 'gsap';

export default function ContactForm({ prefilledMessage, clearPrefill }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState({ show: false, message: '', type: 'success' });
  const toastRef = useRef(null);

  useEffect(() => {
    if (prefilledMessage) {
      setFormData(prev => ({
        ...prev,
        message: `Hello Harsh,\n\nI would like to enquire about the: ${prefilledMessage}.\n\nPlease share more details.`
      }));
      clearPrefill();
    }
  }, [prefilledMessage]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const showToastNotification = (msg, type) => {
    setToast({ show: true, message: msg, type });
    
    // GSAP Enter Animation
    setTimeout(() => {
      if (toastRef.current) {
        gsap.fromTo(toastRef.current,
          { y: 60, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.5, ease: 'back.out(1.5)' }
        );
      }
    }, 50);

    // GSAP Exit Animation after 4.5 seconds
    setTimeout(() => {
      if (toastRef.current) {
        gsap.to(toastRef.current, {
          y: 60,
          opacity: 0,
          duration: 0.4,
          ease: 'power2.in',
          onComplete: () => setToast({ show: false, message: '', type: 'success' })
        });
      }
    }, 4500);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.phone || !formData.message) {
      showToastNotification('Please fill in all the required fields.', 'error');
      return;
    }

    setLoading(true);

    try {
      const apiBase = import.meta.env.DEV ? 'http://localhost:5000/api' : '/api';
      const res = await fetch(`${apiBase}/enquiry`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      const data = await res.json();

      if (res.ok && data.success) {
        showToastNotification(data.message, 'success');
        setFormData({ name: '', email: '', phone: '', message: '' });
      } else {
        showToastNotification(data.message || 'Submission failed. Please try again.', 'error');
      }
    } catch (err) {
      console.error('Error submitting enquiry:', err);
      showToastNotification('Unable to connect to the server. Please ensure MongoDB & server are running.', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="py-24 bg-brand-obsidian text-white border-b border-white/5 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24">
          
          {/* Left Column: Contact info & CTA */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <span className="font-display text-primary text-xs lowercase tracking-wider mb-4 block">
                connect with us
              </span>
              <h2 className="font-display text-3xl sm:text-4xl md:text-5xl mb-6 leading-tight">
                Secure Your Strategic Advantage
              </h2>
              <p className="text-white/60 text-sm leading-relaxed mb-10 max-w-md">
                Get in touch with Harsh and our advisory board today to schedule a confidential discussion or request detail files for our active opportunities.
              </p>

              {/* Direct Info List */}
              <div className="space-y-6">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 border border-primary/20 flex items-center justify-center">
                    <MapPin className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-wider text-white/50 font-bold">Office Address</p>
                    <p className="text-sm font-medium mt-0.5">Sector 3, Arera Colony, Bhopal, MP</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 border border-primary/20 flex items-center justify-center">
                    <Phone className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-wider text-white/50 font-bold">Direct Line</p>
                    <p className="text-sm font-medium mt-0.5">+91 99887 76655</p>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 border border-primary/20 flex items-center justify-center">
                    <Mail className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-wider text-white/50 font-bold">Email Inbox</p>
                    <p className="text-sm font-medium mt-0.5">connect@insightbyharsh.com</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Micro-Disclaimer */}
            <p className="text-[9px] uppercase tracking-wider text-white/40 mt-12 hidden lg:block leading-relaxed">
              * By submitting this enquiry, you agree to our privacy conditions and authorize us to contact you for hospitality advisory services.
            </p>
          </div>

          {/* Right Column: High-end Stationery Form */}
          <div className="lg:col-span-7 bg-surface-container/20 border border-white/5 p-8 md:p-12 backdrop-blur-md">
            <h3 className="font-display text-2xl mb-8 tracking-wide">
              Submit Advisory Enquiry
            </h3>

            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Name */}
                <div className="flex flex-col">
                  <label htmlFor="name" className="text-[10px] uppercase tracking-wider text-primary font-bold mb-2">Your Name *</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="p-2 text-sm bg-transparent border-t-0 border-x-0 border-b border-primary/30 rounded-none transition-all duration-300 text-[#e1e3df] focus:outline-none focus:ring-0 focus:border-b-2 focus:border-primary"
                    placeholder="Enter name"
                    required
                  />
                </div>

                {/* Email */}
                <div className="flex flex-col">
                  <label htmlFor="email" className="text-[10px] uppercase tracking-wider text-primary font-bold mb-2">Email Address *</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="p-2 text-sm bg-transparent border-t-0 border-x-0 border-b border-primary/30 rounded-none transition-all duration-300 text-[#e1e3df] focus:outline-none focus:ring-0 focus:border-b-2 focus:border-primary"
                    placeholder="name@company.com"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Phone */}
                <div className="flex flex-col">
                  <label htmlFor="phone" className="text-[10px] uppercase tracking-wider text-primary font-bold mb-2">Phone Number *</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="p-2 text-sm bg-transparent border-t-0 border-x-0 border-b border-primary/30 rounded-none transition-all duration-300 text-[#e1e3df] focus:outline-none focus:ring-0 focus:border-b-2 focus:border-primary"
                    placeholder="+91 XXXXX XXXXX"
                    required
                  />
                </div>
              </div>

              {/* Message */}
              <div className="flex flex-col">
                <label htmlFor="message" className="text-[10px] uppercase tracking-wider text-primary font-bold mb-2">Message *</label>
                <textarea
                  id="message"
                  name="message"
                  rows="4"
                  value={formData.message}
                  onChange={handleChange}
                  className="p-2 text-sm bg-transparent resize-none border-t-0 border-x-0 border-b border-primary/30 rounded-none transition-all duration-300 text-[#e1e3df] focus:outline-none focus:ring-0 focus:border-b-2 focus:border-primary"
                  placeholder="Provide project specs, timelines or specific enquiry parameters..."
                  required
                />
              </div>

              {/* Submit button */}
              <div className="pt-4">
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full md:w-auto inline-flex items-center justify-center bg-primary text-brand-dark px-10 py-4 font-bold text-xs uppercase tracking-widest hover:bg-white hover:text-brand-dark transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-primary/15"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <span>Submit Request</span>
                      <Send className="w-3.5 h-3.5 ml-2" />
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>

        </div>
      </div>

      {/* Floating Toast Notification */}
      {toast.show && (
        <div 
          ref={toastRef}
          className={`fixed bottom-6 right-6 z-[100] flex items-center space-x-3.5 p-4 shadow-2xl border text-sm max-w-sm backdrop-blur-md ${
            toast.type === 'success' 
              ? 'bg-brand-dark/95 border-primary/45 text-white' 
              : 'bg-red-950/95 border-red-800 text-white'
          }`}
          style={{ opacity: 0, y: 50 }}
        >
          {toast.type === 'success' ? (
            <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
          ) : (
            <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0" />
          )}
          <span className="font-medium tracking-wide">{toast.message}</span>
        </div>
      )}
    </section>
  );
}
