'use client';

import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export default function Home() {
  useEffect(() => {

    // Animations
    const ctx = gsap.context(() => {
      // Hero reveal
      gsap.from('.hero-content > *', {
        y: 50,
        opacity: 0,
        stagger: 0.2,
        duration: 1,
        ease: 'power3.out',
        delay: 1.5, // Wait for preloader
      });

      // Philosophy scrub
      gsap.to('.philosophy-bg', {
        yPercent: 30,
        ease: 'none',
        scrollTrigger: {
          trigger: '.philosophy-section',
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      });

      // Simple fade up for sections
      gsap.utils.toArray('.fade-up').forEach((el: any) => {
        gsap.from(el, {
          y: 40,
          opacity: 0,
          duration: 1,
          scrollTrigger: {
            trigger: el,
            start: 'top 80%',
          },
        });
      });
    });

    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <div className="bg-[#0a0a0a] text-[#f5f5f5] min-h-screen selection:bg-[#f5f5f5] selection:text-black">
      {/* Preloader would go here */}

      <main>
        {/* Hero Section */}
        <section className="h-screen flex flex-col justify-center items-center relative overflow-hidden px-8 bg-black z-20">
          <div className="absolute inset-0 bg-[url('/noise.png')] opacity-10 pointer-events-none mix-blend-overlay"></div>
          <div className="text-center z-10 w-full hero-content">
            <span className="uppercase tracking-widest text-xs font-semibold px-4 py-1 rounded-full border border-white/20 mb-8 inline-block">
              Frontend & Flutter Developer
            </span>
            <h1 className="text-[clamp(3rem,12vw,10rem)] leading-none font-bold uppercase tracking-tighter w-full max-w-full overflow-hidden whitespace-nowrap" style={{ fontFamily: 'var(--font-syncopate), sans-serif' }}>
              Wali Muhammad
            </h1>
            <p className="mt-6 text-xl text-[#8a8a8a] max-w-2xl mx-auto">
              Shipping Ideas Into Reality. <br />
              Frontend & Flutter developer and BSCS student crafting fast, premium, dark-themed digital products — from mobile apps to full web platforms.
            </p>
            
            <div className="flex gap-4 justify-center mt-12">
              <button className="px-8 py-4 bg-white text-black font-semibold rounded-full hover:scale-105 transition-transform duration-300 flex items-center gap-2">
                Explore Work <span>→</span>
              </button>
              <button className="px-8 py-4 border border-white/30 text-white font-semibold rounded-full hover:bg-white/10 transition-colors duration-300 flex items-center gap-2">
                Let's Talk <span>→</span>
              </button>
            </div>
          </div>
        </section>

        {/* Philosophy Section */}
        <section className="philosophy-section relative py-24 md:py-32 px-8 flex items-center justify-center border-t border-white/10 overflow-hidden bg-[#0a0a0a] z-10">
          <div className="absolute inset-0 bg-[#111] philosophy-bg -z-10 h-[120%] -top-[10%]"></div>
          <div className="max-w-4xl mx-auto fade-up">
            <h2 className="text-4xl md:text-6xl font-bold mb-12 uppercase tracking-tight">The Philosophy</h2>
            <p className="text-3xl md:text-5xl leading-tight text-[#8a8a8a] font-medium">
              I believe great software sits at the intersection of clean engineering and deliberate design. Every screen, every interaction is a chance to build something people actually want to use — not just something that works.
            </p>
          </div>
        </section>

        {/* Selected Projects */}
        <section className="py-24 md:py-32 px-8 border-t border-white/10 fade-up bg-[#0a0a0a] relative z-10">
          <div className="max-w-6xl mx-auto">
            <span className="text-sm text-[#8a8a8a] uppercase tracking-widest mb-4 block">Featured Work</span>
            <h2 className="text-5xl md:text-7xl font-bold mb-16 uppercase tracking-tight">Selected Projects</h2>
            
            <div className="flex flex-col border-t border-white/10">
              {['Softadex', 'Veloce', 'GymHelp', 'Aetheris'].map((project, i) => (
                <div key={i} className="group flex justify-between items-center py-12 border-b border-white/10 hover:bg-white/5 transition-colors cursor-pointer px-4">
                  <h3 className="text-4xl md:text-6xl font-bold tracking-tight">{project}</h3>
                  <span className="text-lg text-[#8a8a8a] transition-transform duration-300 group-hover:translate-x-2">View Project ↗</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Experience Section */}
        <section className="py-24 md:py-32 px-8 border-t border-white/10 fade-up bg-[#0a0a0a] relative z-10">
          <div className="max-w-6xl mx-auto">
             <span className="text-sm text-[#8a8a8a] uppercase tracking-widest mb-4 block">Experience</span>
             <h2 className="text-5xl md:text-7xl font-bold mb-16 uppercase tracking-tight">Where I've Been</h2>
             
             <div className="flex flex-col gap-16">
                {/* Exp 1 */}
                <div className="border-l border-white/20 pl-8 relative">
                  <div className="absolute w-3 h-3 bg-white rounded-full -left-[6.5px] top-2"></div>
                  <span className="text-sm text-[#8a8a8a] uppercase tracking-widest mb-2 block">Current · Softadex</span>
                  <h3 className="text-2xl md:text-3xl font-bold mb-4">Founder / Frontend & Flutter Developer</h3>
                  <p className="text-[#8a8a8a] mb-4 max-w-2xl">Building premium web & mobile experiences, leading product from design to deployment.</p>
                  <ul className="space-y-2 text-sm text-[#f5f5f5]">
                    <li className="flex gap-2"><span className="text-[#8a8a8a]">▸</span> Delivered live projects across web (Softadex, Veloce, GymHelp, Aetheris).</li>
                    <li className="flex gap-2"><span className="text-[#8a8a8a]">▸</span> Building BEAST-FIT AI and Iron Pulse.</li>
                    <li className="flex gap-2"><span className="text-[#8a8a8a]">▸</span> Working across frontend, graphic design, and social media marketing.</li>
                  </ul>
                </div>

                {/* Exp 2 */}
                <div className="border-l border-white/20 pl-8 relative">
                  <div className="absolute w-3 h-3 bg-white rounded-full -left-[6.5px] top-2"></div>
                  <span className="text-sm text-[#8a8a8a] uppercase tracking-widest mb-2 block">Past · Apexcify Technologies</span>
                  <h3 className="text-2xl md:text-3xl font-bold mb-4">Frontend & Flutter Developer</h3>
                  <p className="text-[#8a8a8a] mb-4 max-w-2xl">Contributed to client-facing frontend and mobile app development.</p>
                </div>

                {/* Exp 3 */}
                <div className="border-l border-white/20 pl-8 relative">
                  <div className="absolute w-3 h-3 bg-white rounded-full -left-[6.5px] top-2"></div>
                  <span className="text-sm text-[#8a8a8a] uppercase tracking-widest mb-2 block">2024 — Present · University of Karachi (UBIT)</span>
                  <h3 className="text-2xl md:text-3xl font-bold mb-4">BSCS Student</h3>
                  <p className="text-[#8a8a8a] mb-4 max-w-2xl">Self-directed learning alongside coursework.</p>
                </div>
             </div>
          </div>
        </section>

        {/* Contact Section */}
        <section className="py-24 md:py-32 px-8 border-t border-white/10 bg-[#050505] fade-up relative z-10">
          <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16">
            <div>
              <span className="text-sm text-[#8a8a8a] uppercase tracking-widest mb-4 block">Get in Touch</span>
              <h2 className="text-4xl md:text-6xl font-bold mb-8 uppercase tracking-tight">Let's Create Something Extraordinary</h2>
              
              <div className="space-y-6 mt-12">
                <p className="text-lg"><span className="text-[#8a8a8a] w-24 inline-block">Email:</span> hello@walimuhammad.com</p>
                <p className="text-lg"><span className="text-[#8a8a8a] w-24 inline-block">Location:</span> Karachi, Pakistan</p>
                <p className="text-lg flex items-center gap-2">
                  <span className="text-[#8a8a8a] w-24 inline-block">Status:</span> 
                  <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                  Open to opportunities
                </p>
              </div>
            </div>
            
            <form className="flex flex-col gap-8 justify-center">
              <input type="text" placeholder="Name" className="bg-transparent border-b border-white/20 py-4 outline-none focus:border-white transition-colors" />
              <input type="email" placeholder="Email" className="bg-transparent border-b border-white/20 py-4 outline-none focus:border-white transition-colors" />
              <textarea placeholder="Message" rows={4} className="bg-transparent border-b border-white/20 py-4 outline-none focus:border-white transition-colors resize-none"></textarea>
              <button type="submit" className="self-start px-8 py-4 bg-white text-black font-semibold rounded-full hover:scale-105 transition-transform duration-300">
                Send Message
              </button>
            </form>
          </div>
        </section>
      </main>

      <footer className="py-12 text-center text-[#8a8a8a] text-sm border-t border-white/10 relative z-10 bg-[#0a0a0a]">
        © {new Date().getFullYear()} Wali Muhammad. Crafted with passion.
      </footer>
    </div>
  );
}
