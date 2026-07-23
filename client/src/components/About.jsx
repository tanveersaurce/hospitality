import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const sectionRef = useRef(null);
  const textRef = useRef(null);
  const imageContainerRef = useRef(null);
  const parallaxImgRef = useRef(null);

  useEffect(() => {
    // Left text fade & slide in
    gsap.fromTo(textRef.current,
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

    // Right image container fade & slide in
    gsap.fromTo(imageContainerRef.current,
      { x: 50, opacity: 0 },
      {
        x: 0,
        opacity: 1,
        duration: 1.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
          toggleActions: 'play none none none'
        }
      }
    );

    // Image Parallax (Scrub)
    gsap.fromTo(parallaxImgRef.current,
      { y: -30 },
      {
        y: 30,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true
        }
      }
    );
  }, []);

  return (
    <section 
      ref={sectionRef}
      id="about" 
      className="py-24 bg-cream text-slate-800 overflow-hidden relative border-b border-slate-100"
    >
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Main Split Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center mb-16">
          
          {/* Left: Content and Stats */}
          <div ref={textRef} className="lg:col-span-6 flex flex-col items-start">
            <span className="font-display text-primary text-xs lowercase tracking-wider mb-4 block">
              about us
            </span>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl mb-6 leading-tight text-slate-900">
              Driving Madhya Pradesh's Hospitality Growth
            </h2>
            <p className="text-slate-600 text-sm md:text-base leading-relaxed mb-8 max-w-xl">
              Founded to bridge the gap between global investors and regional potential, Insight by Harsh serves as the premier strategic partner for hospitality development. We help you unlock high-yield opportunities across Madhya Pradesh under the transformative <span className="text-slate-800 font-medium italic">MP Tourism Policy 2025</span>.
            </p>
            
            {/* Stats list */}
            <div className="grid grid-cols-3 gap-8 py-6 mb-8 border-l border-primary/30 pl-6 w-full">
              <div>
                <p className="font-display text-2xl md:text-3xl text-primary font-bold">15+</p>
                <p className="text-[9px] uppercase tracking-[0.15em] text-slate-500 font-bold mt-1">Years of Experience</p>
              </div>
              <div>
                <p className="font-display text-2xl md:text-3xl text-primary font-bold">500+</p>
                <p className="text-[9px] uppercase tracking-[0.15em] text-slate-500 font-bold mt-1">Investors Advised</p>
              </div>
              <div>
                <p className="font-display text-2xl md:text-3xl text-primary font-bold">₹1200+ Cr</p>
                <p className="text-[9px] uppercase tracking-[0.15em] text-slate-500 font-bold mt-1">Investment Facilitated</p>
              </div>
            </div>

            <a 
              href="#contact" 
              className="group inline-flex items-center bg-primary text-brand-dark px-10 py-4 text-xs font-bold uppercase tracking-widest hover:bg-brand-dark hover:text-white transition-all duration-300 shadow-md shadow-primary/10"
            >
              <span>Know Our Story</span>
              <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>

          {/* Right: Handshake image in an arch window */}
          <div ref={imageContainerRef} className="lg:col-span-6 relative w-full flex items-center justify-center">
            <div className="overflow-hidden w-full aspect-[4/3] shadow-2xl relative">
              <img 
                ref={parallaxImgRef}
                alt="Professional Advisory Handshake" 
                className="absolute inset-0 w-full h-[120%] object-cover scale-110 select-none"
                src="https://lh3.googleusercontent.com/aida/AP1WRLtMO-iKLdyLZA34yqTP0XYX7CAbzjgIBLNBgrk8zTUr9SMqxH63_krH0g3UsNDLnUu_ftLmoGn_lCLjFhMzedWX0Hg7Ui3qt2m7u_zRuJTMtazXu93negbB_VAn0-cQpaDaLNgHQwFcAXmvwnXyLSaKoRePxv1RvUoY7lj7Yi90eFVfeakJtt-FWGiLtbENJd3CJ9HwXkU7EZpXi34VHJGREEkydOSo_ri2FnG467JX35AKF3YyzdcTzJQE"
              />
              <div className="absolute inset-0 border-[12px] border-white/10 pointer-events-none"></div>
            </div>
          </div>

        </div>

        {/* Bottom trust indicator row */}
        <div className="pt-12 border-t border-primary/20">
          <div className="flex flex-wrap justify-center gap-12 md:gap-20">
            <div className="flex items-center space-x-3 text-slate-800/80 hover:text-slate-900 transition-colors">
              <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0" />
              <span className="text-[10px] font-bold uppercase tracking-[0.2em]">Govt. of MP Tourism Recognized</span>
            </div>
            <div className="flex items-center space-x-3 text-slate-800/80 hover:text-slate-900 transition-colors">
              <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0" />
              <span className="text-[10px] font-bold uppercase tracking-[0.2em]">Trusted by 50+ Hoteliers</span>
            </div>
            <div className="flex items-center space-x-3 text-slate-800/80 hover:text-slate-900 transition-colors">
              <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0" />
              <span className="text-[10px] font-bold uppercase tracking-[0.2em]">End-to-End Advisory Support</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
