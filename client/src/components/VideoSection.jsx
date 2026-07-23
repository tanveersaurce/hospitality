import React from 'react';

export default function VideoSection() {
  return (
    <section className="relative h-[550px] w-full flex items-center justify-center overflow-hidden bg-brand-obsidian">
      {/* Fallback Background Image */}
      <img 
        alt="Bhopal Lake View" 
        className="absolute inset-0 w-full h-full object-cover select-none"
        src="https://lh3.googleusercontent.com/aida-public/AB6AXuBNfC2ziJwgXY2ZG95biWPZkvMK4ZqhLAag-EteMK9cE3wwFpf7aZpSmveMB-Eup6cKxcLIOXaxyeVjhdRohimAeBdwmQQc4xh8y2cyToT0Sz9KKcSrUpeX0-hnqHmvgFmDRLkr-_l8s-YaKQswkhyM6PWvWoxZDgNndFP7zDDvF4OsxEIJfn2NGRMI9PJm8FliBGgACMEf3DwdG6Mw8h_k0k-vACTO05thJZZzcrBQ_fOOaBkST6JNH-tcCENcR9sfapHZ7fMK9fQr"
      />

      {/* Background Video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover select-none pointer-events-none"
      >
        <source src="/1303-145340146.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>
      
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-brand-dark/50 mix-blend-multiply"></div>
      <div className="absolute inset-0 bg-gradient-to-t from-brand-obsidian via-transparent to-brand-obsidian/30"></div>

      {/* Content */}
      <div className="relative z-10 text-center max-w-3xl px-6 flex flex-col items-center">
        <span className="font-display text-primary text-xs lowercase tracking-wider mb-4 block">
          hotel showcase
        </span>
        
        <h2 className="font-display text-3xl sm:text-4xl md:text-5xl text-white mb-10 leading-tight text-shadow max-w-2xl">
          Discover MP's Hospitality Potential
        </h2>
      </div>
    </section>
  );
}
