import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const solutions = [
  {
    header: "analytics",
    title: "Market Feasibility Studies",
    description: "Rigorous market demand studies, competitor benchmarking, and detailed cash-flow projection modeling."
  },
  {
    header: "gavel",
    title: "Policy & Compliance",
    description: "Maximizing incentives under the MP Tourism Policy 2025, licensing facilitation, and subsidy collection."
  },
  {
    header: "map",
    title: "Site Selection Advisory",
    description: "Sourcing pre-vetted land banks, checking clear titles, zoning verifications, and site feasibility."
  },
  {
    header: "account_balance",
    title: "Financial Structuring",
    description: "Arranging structured project funding, debt syndication, and private equity investments."
  },
  {
    header: "handshake",
    title: "Operator Tie-ups",
    description: "Matching properties with international hotel chains, MOU drafting, and contract negotiations."
  },
  {
    header: "business",
    title: "Project Execution Support",
    description: "Design consultancy, construction milestones mapping, pre-opening advisory, and quality audits."
  }
];

export default function Solutions() {
  const gridRef = useRef(null);
  const titleRef = useRef(null);

  useEffect(() => {
    // Title fade up
    gsap.fromTo(titleRef.current,
      { opacity: 0, y: 20 },
      {
        opacity: 1,
        y: 0,
        duration: 0.6,
        scrollTrigger: {
          trigger: titleRef.current,
          start: 'top 90%',
          toggleActions: 'play none none none'
        }
      }
    );

    // Staggered rotate-in fade of cards
    const cards = gridRef.current.children;
    gsap.fromTo(cards,
      { opacity: 0, scale: 0.96, rotation: -2, y: 30 },
      {
        opacity: 1,
        scale: 1,
        rotation: 0,
        y: 0,
        stagger: 0.1,
        duration: 0.8,
        ease: 'back.out(1.1)',
        scrollTrigger: {
          trigger: gridRef.current,
          start: 'top 85%',
          toggleActions: 'play none none none'
        }
      }
    );
  }, []);

  return (
    <section id="solutions" className="py-24 bg-white text-slate-800 border-b border-slate-100 relative z-10">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Title */}
        <div ref={titleRef} className="text-center mb-20">
          <span className="font-display text-primary text-xs lowercase tracking-wider mb-4 block">
            expert solutions
          </span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl text-slate-900 leading-tight">
            Our Advisory Solutions
          </h2>
        </div>

        {/* 2x3 Grid */}
        <div 
          ref={gridRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {solutions.map((sol, index) => {
            return (
              <div 
                key={index}
                className="bg-white border border-slate-100 p-10 hover:border-primary/40 transition-all duration-300 shadow-sm hover:shadow-xl flex flex-col items-center text-center group"
              >
                {/* Gold lowercase serif header text */}
                <span className="font-display text-2xl text-primary lowercase tracking-wide mb-6 group-hover:scale-105 transition-transform duration-300 select-none">
                  {sol.header}
                </span>

                {/* Subtitle */}
                <h3 className="font-sans text-sm font-bold text-slate-800 mb-3 tracking-wide">
                  {sol.title}
                </h3>
                
                {/* Description */}
                <p className="text-xs text-slate-500 leading-relaxed">
                  {sol.description}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
