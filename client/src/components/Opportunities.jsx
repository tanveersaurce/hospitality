import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MapPin, Layers, ShieldCheck, Zap } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    title: "Heritage Boutique Hotel Site",
    location: "Orchha, Madhya Pradesh",
    price: "From ₹8.5 Cr",
    badge: "Land Bank",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDeaaeTAiYx6ddcjY105fFl76kJoG_cDa73jF9cADJQH_BEhlQ3YTpfZws7qd-2UF_5D-bPDiRrw41gEo6tq4ZywfaeAcayVUOKH7KdS8eXIozhtNmYp2Cv--fi_HjA-06tqeXb33BvnyITWQZRqiXhfaav6A7WvuXq2yKXRQ8EdupS5oJ9fX13kzBNdIHGKsMdcSQMBPnH03Y1UX7LzGmGmT4n3aYkF8TS35rMOuZSE9fc2rV57_2ucfvb8LEZ0JMcSxGU2nL_sjoQ",
    specs: [
      { label: "5.2 ACRES", desc: "LAND BANK", icon: Layers },
      { label: "RESORT TYPE", desc: "ZONE", icon: MapPin },
      { label: "CLEAR TITLE", desc: "LEGAL", icon: ShieldCheck },
      { label: "FAST TRACK", desc: "APPROVAL", icon: Zap }
    ]
  },
  {
    title: "Business Hotel Development",
    location: "Indore, Hub Center",
    price: "From ₹12.0 Cr",
    badge: "Pre-Leased",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuA_vXviNtAoLofdE34Ac6mdQTv0W_XeAF-w9m6Cjtr8ej3esSPyzNiPaKsgPmhFmJvQ5DA4myoM0mL15BKbcWaFNgRhTEMS8YtrRkcqt450th4lP9INfzSWmDa9DhOSwZCyaY4clV2hwWjKDYRwsxnzoc7e_4ed0ZQFRcAyeRz4P-P8CMiHy6v0edIAp0DpIoDdaYuorM6D3xA3WaWR-plt2HWO2oQ-clGSJSwgHA1RroYCqKXksVwkyv-XAvRPAbN7TP5eJYGVGTWq",
    specs: [
      { label: "URBAN SECTOR", desc: "CITY", icon: Layers },
      { label: "80+ KEYS", desc: "CAPACITY", icon: MapPin },
      { label: "MP POLICY V2", desc: "SUB", icon: ShieldCheck },
      { label: "READY TO BUILD", desc: "ZONE", icon: Zap }
    ]
  }
];

export default function Opportunities({ onEnquire }) {
  const containerRef = useRef(null);
  const gridRef = useRef(null);

  useEffect(() => {
    const cards = gridRef.current.children;

    gsap.fromTo(cards,
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        stagger: 0.2,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 80%',
          toggleActions: 'play none none none'
        }
      }
    );
  }, []);

  return (
    <section 
      ref={containerRef}
      id="opportunities" 
      className="py-24 bg-white border-b border-slate-100 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="font-display text-primary text-xs lowercase tracking-wider mb-4 block">
            prime selection
          </span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl text-slate-900 leading-tight">
            Hospitality Investment Opportunities
          </h2>
        </div>

        {/* 2-Column Grid of Cards */}
        <div 
          ref={gridRef}
          className="grid grid-cols-1 lg:grid-cols-2 gap-12"
        >
          {projects.map((proj, idx) => (
            <div 
              key={idx}
              className="flex flex-col md:flex-row bg-white border border-slate-100 shadow-lg overflow-hidden group transition-all duration-500 hover:shadow-2xl hover:border-primary/20"
            >
              {/* Left Side: Image & Badge */}
              <div className="md:w-1/2 overflow-hidden relative aspect-[4/3] md:aspect-auto">
                <img 
                  alt={proj.title} 
                  className="w-full h-full object-cover transform scale-100 group-hover:scale-105 transition-transform duration-700 select-none"
                  src={proj.image}
                />
                <div className="absolute top-6 left-6 bg-primary text-brand-dark px-4 py-1.5 text-[9px] font-bold uppercase tracking-wider shadow-lg">
                  {proj.badge}
                </div>
              </div>

              {/* Right Side: Details & Actions */}
              <div className="md:w-1/2 p-8 flex flex-col justify-between">
                <div>
                  <p className="text-primary font-bold text-xs uppercase tracking-widest mb-2">
                    {proj.price}
                  </p>
                  <h3 className="font-display text-2xl text-slate-900 mb-3 group-hover:text-primary transition-colors">
                    {proj.title}
                  </h3>
                  <p className="text-[10px] uppercase tracking-[0.15em] text-slate-500 mb-6 flex items-center">
                    <MapPin className="w-3.5 h-3.5 mr-1 text-primary" />
                    {proj.location}
                  </p>

                  {/* Icon Specs Grid */}
                  <div className="grid grid-cols-2 gap-4 mb-8">
                    {proj.specs.map((spec, sIdx) => {
                      const SpecIcon = spec.icon;
                      return (
                        <div key={sIdx} className="flex items-center space-x-2">
                          <SpecIcon className="w-4 h-4 text-primary flex-shrink-0" />
                          <div className="flex flex-col">
                            <span className="text-[9px] font-bold text-slate-800 leading-none">{spec.label}</span>
                            <span className="text-[8px] text-slate-400 font-medium leading-none mt-1">{spec.desc}</span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Buttons */}
                <div className="flex space-x-3 mt-auto">
                  <button 
                    onClick={() => onEnquire(`Details request for: ${proj.title}`)}
                    className="flex-1 border border-slate-200 py-3 text-[9px] font-bold uppercase tracking-widest hover:bg-slate-50 transition-colors text-slate-700"
                  >
                    View Details
                  </button>
                  <button 
                    onClick={() => onEnquire(`Interested in: ${proj.title} (${proj.location})`)}
                    className="flex-1 bg-primary text-brand-dark py-3 text-[9px] font-bold uppercase tracking-widest hover:bg-brand-dark hover:text-white transition-all duration-300"
                  >
                    Enquire Now
                  </button>
                </div>
              </div>

            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="mt-16 text-center">
          <button 
            onClick={() => onEnquire('Requesting general brochure for all investment opportunities')}
            className="px-12 py-4 border border-primary text-primary text-[10px] font-bold uppercase tracking-[0.3em] hover:bg-primary hover:text-brand-dark transition-all duration-300 bg-transparent"
          >
            View All Opportunities
          </button>
        </div>

      </div>
    </section>
  );
}
