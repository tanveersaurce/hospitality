import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function Partner() {
  const sectionRef = useRef(null);
  const leftRef = useRef(null);
  const rightRef = useRef(null);

  useEffect(() => {
    // Left images slide in from left
    gsap.fromTo(leftRef.current,
      { x: -50, opacity: 0 },
      {
        x: 0,
        opacity: 1,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
          toggleActions: 'play none none none'
        }
      }
    );

    // Right text/boxes slide in from right
    gsap.fromTo(rightRef.current,
      { x: 50, opacity: 0 },
      {
        x: 0,
        opacity: 1,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
          toggleActions: 'play none none none'
        }
      }
    );
  }, []);

  return (
    <section 
      ref={sectionRef}
      id="partner"
      className="py-24 bg-white text-slate-800 overflow-hidden relative border-b border-slate-100"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Column: Overlapping images */}
          <div ref={leftRef} className="lg:col-span-6 flex gap-4">
            <div className="w-1/2 pt-12">
              <img 
                alt="Luxury Hotel Exterior" 
                className="w-full h-[400px] object-cover shadow-xl scale-100 hover:scale-102 transition-transform duration-500" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBchS7qsy6tGa_WcP3wEOmZtE20CJNPAh-itq_-MT8Zh1laOBxGgmuuWaPuM-h_6fPjt6x4gCaC81EoaMdb44DdFoxDMUracXIN1Op8_vWy6k5DwBi0jDGjhwXERbpLfu2PFz97fKzc9v9X6Ir7ZZATwRy-ddfggoYrSkS5Q4b5cud6x_0RiPAiUrozCo1kmHZltAn3WrXfMreIXfDX1hHBpyetk_Je9tfdsSXBdSA_IGAxH-oXntrlblQiN9FtAsy_e1hhGbycgk0H"
              />
            </div>
            <div className="w-1/2">
              <img 
                alt="Luxury Hotel Interior" 
                className="w-full h-[400px] object-cover shadow-xl scale-100 hover:scale-102 transition-transform duration-500" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuB3bX2_zTjPfPI_9_DojAYgoIs-vviUHBzUW3JW1fmBovkZG2BQxDAs_uwoKOP82HC2zMqWJZKvhOWgLF4CEPD64LO86d6SNcUYZTCXBEuyZL9KU8Jj6pPPxh5VkzVOQeF-uj24MHA2opdQ8p7m_H_HybQRXjHkfwHn1ME6nebZtawIjhNnzj5SuWYOcMKTg7M5pvvioojjrIVY9kXoYWU7nW0xiYfwlBTr-PeljwGt5EJMl5XJLppIWw4MEI6cs5jCHVE-L-DHvTIi"
              />
            </div>
          </div>

          {/* Right Column: Descriptions & stacked media cards */}
          <div ref={rightRef} className="lg:col-span-6 flex flex-col items-start">
            <span className="font-display text-primary text-xs lowercase tracking-wider mb-4 block">
              welcome to insight
            </span>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl mb-6 leading-tight text-slate-900">
              Your Partner in MP's Hospitality Growth Story
            </h2>
            <p className="text-slate-600 text-sm md:text-base leading-relaxed mb-8 max-w-xl font-sans">
              We bridge the gap between vision and reality. Our mission is to facilitate transformative hospitality projects across Madhya Pradesh, leveraging the state's rich heritage and the progressive <span className="italic font-medium text-slate-800">MP Tourism Policy 2025</span> to create world-class destinations.
            </p>

            {/* Stacked boxes matching screen.png */}
            <div className="w-full max-w-md space-y-4 mb-8">
              {/* MP Tourism grey box card */}
              <div className="bg-[#4D5350] p-6 flex items-center justify-center h-40 border border-white/10 shadow-md">
                <img 
                  alt="MP Tourism Logo" 
                  className="h-16 object-contain filter invert brightness-200" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDybHf6AH-pygWpHs_ckXwXSQ-VJy563IgBdI9gKfTwwDbiNB93scmGKJDjMD-g0GZDPKf3axptXHnCI6u6F6pnFIlUdbOaPIBHytQQaVh9UqRpZG9a8okJiSafMDIXbTKIysjnvq6afDpxHDeqVEw1IMlbUwiVMbySReg19CG375XyPqtwNjV48FahN6o5lCwtNTquk9WcUJ0WU7MhIiFQ8gIYHJE0HXacXyAoqM_7y3WtmeFEeX4H-Y0qO0xgvXt1WSGiSHyDbm3h"
                />
              </div>

              {/* Building/hotel card image */}
              <div className="overflow-hidden shadow-md h-40">
                <img 
                  alt="Global Hotel Brand Showcase" 
                  className="w-full h-full object-cover" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuA_RAJ6nG0FQhRx_FVj22MHTe8nJt9SfZ_WjrHRYl5Ni9mOhBb2gApUmJkelx8cgcUfcJidtfsN8Lqpvr6j9eJVcVC8XF0K3HGBktn5tVBmg0MO0CTSD5QcWfKJBJzyeu0OyesLiqdKf0Xsl4TW3FPjcamui4U5tk86DtnVHmEARcHUulUiUVIj6gmphYHzgsORMJa5qFv7nEzFIep9vWoQWFx7wurHvcWbA0rfPXWvQivPFXL77iuBKJrZvdtcTTn4UXj5JpYvE0P4"
                />
              </div>
            </div>

            {/* Read More link */}
            <a 
              href="#about"
              className="group inline-flex items-center text-primary hover:text-primary-dark font-display text-lg lowercase tracking-wide transition-all duration-300 select-none"
            >
              <span>read more</span>
              <span className="ml-1 group-hover:translate-x-1 transition-transform font-sans">→</span>
            </a>
          </div>

        </div>
      </div>
    </section>
  );
}
