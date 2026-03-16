import { useState, useEffect } from 'react';
import { ChevronDown, Play } from 'lucide-react';
import { stats } from '../data/index.js';

const heroImages = [
  'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1400&q=85',
  'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1400&q=85',
  'https://images.unsplash.com/photo-1613977257592-4871e5fcd7c4?w=1400&q=85',
];

function AnimatedCounter({ target, suffix, started }) {
  const [count, setCount] = useState(0);
  const num = parseInt(target);

  useEffect(() => {
    if (!started) return;
    let start = null;
    const duration = 1800;
    const step = (ts) => {
      if (!start) start = ts;
      const p = Math.min((ts - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setCount(Math.round(eased * num));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [started, num]);

  return (
    <span className="font-serif text-3xl font-normal text-[#1C1B18] tabular-nums">
      {count.toLocaleString()}{suffix}
    </span>
  );
}

export default function Hero() {
  const [imgIdx, setImgIdx]       = useState(0);
  const [fading, setFading]       = useState(false);
  const [statsStarted, setStats]  = useState(false);
  const [mounted, setMounted]     = useState(false);

  useEffect(() => {
    setMounted(true);
    const t = setTimeout(() => setStats(true), 800);
    return () => clearTimeout(t);
  }, []);

  // Auto-cycle hero images
  useEffect(() => {
    const id = setInterval(() => {
      setFading(true);
      setTimeout(() => {
        setImgIdx(i => (i + 1) % heroImages.length);
        setFading(false);
      }, 600);
    }, 5000);
    return () => clearInterval(id);
  }, []);

  return (
    <section id="hero" className="relative min-h-screen grid md:grid-cols-2" style={{ paddingTop: 68 }}>

      {/* ── Left panel ── */}
      <div className="flex flex-col justify-center px-8 md:px-12 lg:px-16 py-20 bg-white relative z-10">

        {/* Eyebrow */}
        <div
          className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#EAF2EE] text-[#2A5C45] text-[11px] font-medium tracking-widest uppercase mb-8 w-fit transition-all duration-700 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
          style={{ transitionDelay: '0.1s' }}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#2A5C45] animate-pulse" />
          Trusted Since 2005
        </div>

        {/* Headline */}
        <h1
          className={`font-serif text-5xl lg:text-6xl xl:text-7xl font-normal leading-tight tracking-tight text-[#1C1B18] mb-6 transition-all duration-700 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
          style={{ transitionDelay: '0.22s' }}
        >
          Find a home that{' '}
          <em className="italic text-[#2A5C45] not-italic" style={{ fontStyle: 'italic' }}>feels</em>
          <br />just right
        </h1>

        {/* Desc */}
        <p
          className={`text-[16px] text-[#5C5750] leading-relaxed max-w-md mb-10 transition-all duration-700 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
          style={{ transitionDelay: '0.34s' }}
        >
          We handle buying, selling, renting, and commercial spaces across India's fastest-growing cities — all under one roof.
        </p>

        {/* CTA buttons */}
        <div
          className={`flex flex-wrap gap-3 mb-14 transition-all duration-700 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
          style={{ transitionDelay: '0.46s' }}
        >
          <a
            href="#listings"
            className="px-7 py-3.5 bg-[#2A5C45] text-white font-medium rounded-lg no-underline hover:bg-[#1f4733] transition-all duration-200 hover:-translate-y-0.5 active:scale-95 shadow-sm hover:shadow-md"
          >
            Browse Listings
          </a>
          <a
            href="#contact"
            className="px-7 py-3.5 border-2 border-[#E0DDD7] text-[#1C1B18] font-medium rounded-lg no-underline hover:border-[#2A5C45] hover:text-[#2A5C45] transition-all duration-200 flex items-center gap-2 group"
          >
            <span className="w-7 h-7 rounded-full bg-[#EAF2EE] flex items-center justify-center group-hover:bg-[#2A5C45] transition-colors">
              <Play size={10} className="text-[#2A5C45] group-hover:text-white translate-x-0.5" fill="currentColor" />
            </span>
            Book a Tour
          </a>
        </div>

        {/* Stats */}
        <div
          className={`grid grid-cols-2 sm:grid-cols-4 gap-6 pt-8 border-t border-[#E0DDD7] transition-all duration-700 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
          style={{ transitionDelay: '0.58s' }}
        >
          {stats.map(s => (
            <div key={s.label}>
              <AnimatedCounter target={s.value} suffix={s.suffix} started={statsStarted} />
              <div className="text-[11px] text-[#A8A49C] tracking-widest uppercase mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* ── Right panel — image ── */}
      <div className="relative overflow-hidden min-h-[55vw] md:min-h-0">
        <img
          key={imgIdx}
          src={heroImages[imgIdx]}
          alt="Property"
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${fading ? 'opacity-0' : 'opacity-100'}`}
        />
        {/* overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent pointer-events-none" />

        {/* Image dots */}
        <div className="absolute bottom-6 right-6 flex gap-2 z-10">
          {heroImages.map((_, i) => (
            <button
              key={i}
              onClick={() => setImgIdx(i)}
              className={`w-2 h-2 rounded-full transition-all duration-300 border-none cursor-pointer ${
                i === imgIdx ? 'bg-white w-6' : 'bg-white/50 hover:bg-white/80'
              }`}
            />
          ))}
        </div>

        {/* Floating badge */}
        <div className="absolute bottom-8 left-8 bg-white rounded-2xl p-4 shadow-xl float-anim z-10 min-w-[190px]">
          <div className="text-[10px] text-[#A8A49C] tracking-widest uppercase mb-1">Featured Property</div>
          <div className="text-[15px] font-medium text-[#1C1B18] mb-0.5">Skyview Residences</div>
          <div className="font-serif text-xl text-[#2A5C45]">₹2.4 Crore</div>
        </div>
      </div>

      {/* Scroll indicator */}
      <a
        href="#search"
        className="absolute bottom-6 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-1 text-[11px] text-[#A8A49C] tracking-widest uppercase no-underline hover:text-[#2A5C45] transition-colors z-10 animate-bounce"
      >
        <span>Scroll</span>
        <ChevronDown size={16} />
      </a>
    </section>
  );
}
