import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const features = [
  {
    header: "policy",
    title: "Govt. Policy Expertise",
    description: "Navigating complex regulations with deep insights into MP Tourism guidelines."
  },
  {
    header: "architecture",
    title: "End-to-End Support",
    description: "From initial land acquisition to operational handover and branding."
  },
  {
    header: "insights",
    title: "Trusted Guidance",
    description: "Data-driven strategies for local and international investors alike."
  },
  {
    header: "payments",
    title: "Best Returns",
    description: "Transparent financial modeling to ensure maximum ROI on your capital."
  }
];

export default function TrustFeatures() {
  const containerRef = useRef(null);

  useEffect(() => {
    const columns = containerRef.current.children;
    
    gsap.fromTo(columns, 
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 85%',
          toggleActions: 'play none none none'
        }
      }
    );
  }, []);

  return (
    <section className="py-20 bg-white border-b border-slate-100 relative z-10">
      <div className="max-w-7xl mx-auto px-6">
        <div 
          ref={containerRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 md:gap-16"
        >
          {features.map((item, index) => {
            return (
              <div 
                key={index} 
                className="flex flex-col items-center text-center group"
              >
                {/* Gold lowercase serif header */}
                <span className="font-display text-3xl text-primary lowercase tracking-wide mb-6 group-hover:scale-105 transition-transform duration-300 select-none">
                  {item.header}
                </span>
                
                {/* Title */}
                <h3 className="text-sm font-bold text-slate-800 mb-2 tracking-wide font-sans">
                  {item.title}
                </h3>
                
                {/* Description */}
                <p className="text-xs text-slate-500 leading-relaxed max-w-xs font-sans">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
