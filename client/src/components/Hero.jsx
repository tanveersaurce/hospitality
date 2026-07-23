import React, { useEffect, useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import gsap from 'gsap';

export default function Hero() {
  const overlayRef = useRef(null);
  const badgeRef = useRef(null);
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const ctaRef = useRef(null);
  const statsBarRef = useRef(null);

  const yearsRef = useRef(null);
  const investorsRef = useRef(null);
  const ratingRef = useRef(null);

  useEffect(() => {
    // Entrance animations
    const tl = gsap.timeline();
    
    tl.fromTo(overlayRef.current, 
      { opacity: 0 }, 
      { opacity: 1, duration: 1.2, ease: 'power2.out' }
    );
    
    tl.fromTo(badgeRef.current, 
      { opacity: 0, y: -20 }, 
      { opacity: 1, y: 0, duration: 0.6, ease: 'back.out(1.7)' },
      '-=0.6'
    );
    
    tl.fromTo([titleRef.current, subtitleRef.current, ctaRef.current], 
      { opacity: 0, y: 30 }, 
      { opacity: 1, y: 0, duration: 0.8, stagger: 0.2, ease: 'power3.out' },
      '-=0.4'
    );

    tl.fromTo(statsBarRef.current, 
      { opacity: 0, y: 40 }, 
      { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' },
      '-=0.4'
    );

    // Number Tweening matching screen.png
    const yearsTarget = { val: 0 };
    const investorsTarget = { val: 0 };
    const ratingTarget = { val: 0 };

    tl.to(yearsTarget, {
      val: 15,
      duration: 2,
      ease: 'power2.out',
      onUpdate: () => {
        if (yearsRef.current) yearsRef.current.innerText = Math.floor(yearsTarget.val) + ' Years';
      }
    }, '-=0.4');

    tl.to(investorsTarget, {
      val: 500,
      duration: 2,
      ease: 'power2.out',
      onUpdate: () => {
        if (investorsRef.current) investorsRef.current.innerText = Math.floor(investorsTarget.val) + '+ Investors';
      }
    }, '<');

    tl.to(ratingTarget, {
      val: 4.9,
      duration: 2,
      ease: 'power2.out',
      onUpdate: () => {
        if (ratingRef.current) ratingRef.current.innerText = ratingTarget.val.toFixed(1) + '/5 Rating';
      }
    }, '<');

  }, []);

  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-brand-obsidian">
      {/* Background Image with Overlay */}
      <img 
        alt="Luxury Resort Background" 
        className="absolute inset-0 w-full h-full object-cover select-none scale-105"
        src="https://lh3.googleusercontent.com/aida-public/AB6AXuA88h9NlGqyqOv1YDGihKmvwcIyh63916b5XtTh-fWRB02pI21Yq83-ypFODAUJKJ51vDCvQjiWeUAyIuw8wDPBrCsFwfQy2mCdOVrG4Vl6SmTQk0iE3CYF5L-7WhOcYaY2Q_tvhFLId9ils--IULagE9MS_TS-pNGj8i8-S09RjXbuvt5JlypglB57nussIBSqZ0j4nyoTeUipDB4-Ji5N_qnipKvEBOS1GVBdPxqBTQZtMd1EwMGmEXkBuHz7YzuocuCS0OlImXdS"
      />
      <div ref={overlayRef} className="absolute inset-0 bg-gradient-to-b from-brand-obsidian/40 to-brand-obsidian/85"></div>

      {/* Main Content */}
      <div className="relative z-10 text-center max-w-5xl px-4 md:px-12 flex flex-col items-center">
        <span 
          ref={badgeRef}
          className="font-display text-primary text-xs lowercase tracking-wider mb-6 block"
        >
          govt. recognized / advisory
        </span>
        
        <h1 
          ref={titleRef}
          className="font-display text-4xl sm:text-5xl md:text-7xl text-white mb-8 leading-[1.15] text-shadow max-w-4xl tracking-tight"
        >
          Unlock Hospitality Investment Opportunities in Madhya Pradesh
        </h1>
        
        <p 
          ref={subtitleRef}
          className="text-white/80 text-base md:text-xl font-light mb-10 max-w-3xl leading-relaxed"
        >
          Facilitating investments leverage the <span className="text-primary font-medium italic">MP Tourism Policy 2025</span>. Your strategic partner for high-yield hospitality ventures in the heart of India.
        </p>
        
        <div ref={ctaRef} className='mb-30'>
          <a 
            href="#opportunities" 
            className="group inline-flex items-center bg-primary text-brand-dark px-10 py-4 font-bold text-xs uppercase tracking-widest hover:bg-white hover:text-brand-dark transition-all duration-300 shadow-xl shadow-primary/20"
          >
            <span>EXPLORE OPPORTUNITIES / Enquiry</span>
            <span className="ml-2 group-hover:translate-x-1 transition-transform font-sans">→</span>
          </a>
        </div>
      </div>

      {/* Bottom Floating Stats Bar */}
      <div 
        ref={statsBarRef}
        className="absolute bottom-0 left-0 w-full bg-brand-obsidian/60 backdrop-blur-xl border-t border-white/10"
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-white/10 py-6 md:py-8">
          <div className="text-center px-6 py-4 md:py-2">
            <p ref={yearsRef} className="text-white text-3xl font-display font-bold text-shadow">0</p>
            <p className="text-primary/70 text-[9px] uppercase tracking-[0.25em] font-semibold mt-1">of Professional Advisory</p>
          </div>
          <div className="text-center px-6 py-4 md:py-2">
            <p ref={investorsRef} className="text-white text-3xl font-display font-bold text-shadow">0</p>
            <p className="text-primary/70 text-[9px] uppercase tracking-[0.25em] font-semibold mt-1">Guided to Success</p>
          </div>
          <div className="text-center px-6 py-4 md:py-2">
            <p ref={ratingRef} className="text-white text-3xl font-display font-bold text-shadow">0</p>
            <p className="text-primary/70 text-[9px] uppercase tracking-[0.25em] font-semibold mt-1">Client Satisfaction</p>
          </div>
        </div>
      </div>
    </section>
  );
}
