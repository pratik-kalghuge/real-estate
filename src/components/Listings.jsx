import { useState, useEffect, useRef } from 'react';
import { MapPin, Bed, Bath, Square, Car, Heart } from 'lucide-react';
import { listings } from '../data/index.js';

const filters = ['All', 'Buy', 'Rent', 'Commercial', 'New'];

function useRevealOnScroll() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { el.classList.add('visible'); obs.unobserve(el); } },
      { threshold: 0.1 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return ref;
}

const statusColors = {
  'For Sale':   'bg-white text-[#2A5C45] font-semibold',
  'For Rent':   'bg-[#1C1B18] text-white/90',
  'New Launch': 'bg-[#C47B3A] text-white',
};

function ListingCard({ listing, index, wide }) {
  const ref = useRevealOnScroll();
  const [liked, setLiked] = useState(false);

  return (
    <div
      ref={ref}
      className={`reveal group bg-white border border-[#E0DDD7] rounded-2xl overflow-hidden cursor-pointer
        hover:shadow-[0_16px_48px_rgba(28,27,24,0.12)] hover:-translate-y-1.5 transition-all duration-300
        ${wide ? 'md:col-span-2' : ''}`}
      style={{ transitionDelay: `${index * 0.08}s` }}
    >
      {/* Image */}
      <div className="card-img-zoom relative">
        <img
          src={listing.image}
          alt={listing.name}
          className={`w-full object-cover ${wide ? 'h-64 md:h-80' : 'h-56'}`}
          loading="lazy"
        />
        {/* Badges */}
        <div className="absolute top-3 left-3 flex gap-2">
          <span className={`px-2.5 py-1 rounded text-[10px] font-semibold tracking-wide ${statusColors[listing.status] || 'bg-white text-[#1C1B18]'}`}>
            {listing.status}
          </span>
          <span className="px-2.5 py-1 rounded text-[10px] bg-black/40 text-white/90 backdrop-blur-sm">
            {listing.type}
          </span>
        </div>
        {/* Favourite */}
        <button
          onClick={e => { e.stopPropagation(); setLiked(l => !l); }}
          className={`absolute top-3 right-3 w-8 h-8 rounded-full bg-white flex items-center justify-center shadow transition-transform hover:scale-110 active:scale-95 border-none cursor-pointer ${liked ? 'text-[#C47B3A]' : 'text-[#A8A49C]'}`}
        >
          <Heart size={14} fill={liked ? 'currentColor' : 'none'} />
        </button>
      </div>

      {/* Body */}
      <div className="p-5">
        <div className="font-serif text-[22px] text-[#1C1B18] mb-1">{listing.price}</div>
        <div className="text-[15px] font-medium text-[#1C1B18] mb-1">{listing.name}</div>
        <div className="flex items-center gap-1.5 text-[13px] text-[#A8A49C] mb-4">
          <MapPin size={12} strokeWidth={2} />
          {listing.location}
        </div>
        <div className="border-t border-[#E0DDD7] pt-4 flex flex-wrap gap-4">
          {listing.beds && (
            <div className="flex items-center gap-1.5 text-[12px] text-[#5C5750]">
              <Bed size={13} className="text-[#A8A49C]" />
              <strong className="text-[#1C1B18] font-medium">{listing.beds}</strong> Beds
            </div>
          )}
          {listing.baths && (
            <div className="flex items-center gap-1.5 text-[12px] text-[#5C5750]">
              <Bath size={13} className="text-[#A8A49C]" />
              <strong className="text-[#1C1B18] font-medium">{listing.baths}</strong> Baths
            </div>
          )}
          <div className="flex items-center gap-1.5 text-[12px] text-[#5C5750]">
            <Square size={13} className="text-[#A8A49C]" />
            <strong className="text-[#1C1B18] font-medium">{listing.sqft}</strong> sq.ft
          </div>
          {listing.parking && (
            <div className="flex items-center gap-1.5 text-[12px] text-[#5C5750]">
              <Car size={13} className="text-[#A8A49C]" />
              <strong className="text-[#1C1B18] font-medium">{listing.parking}</strong> Parking
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function Listings() {
  const [activeFilter, setFilter] = useState('All');
  const headerRef = useRevealOnScroll();

  const filtered = listings.filter(l => {
    if (activeFilter === 'All') return true;
    return l.tag === activeFilter.toLowerCase();
  });

  return (
    <section id="listings" className="py-24 px-6 bg-white">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div ref={headerRef} className="reveal flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
          <div>
            <div className="text-[11px] font-semibold text-[#2A5C45] tracking-widest uppercase mb-2">Latest Properties</div>
            <h2 className="font-serif text-4xl md:text-5xl font-normal text-[#1C1B18] leading-tight">Featured Listings</h2>
            <p className="text-[#5C5750] mt-3 max-w-md text-[15px] leading-relaxed">
              Verified, RERA-registered properties across residential, commercial, and rental categories.
            </p>
          </div>
          <a href="#" className="text-[14px] font-medium text-[#2A5C45] no-underline flex items-center gap-1.5 hover:gap-3 transition-all whitespace-nowrap group">
            View all properties
            <span className="group-hover:translate-x-1 transition-transform inline-block">→</span>
          </a>
        </div>

        {/* Filter chips */}
        <div className="flex flex-wrap gap-2 mb-10">
          {filters.map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-5 py-2 rounded-full text-[13px] border-[1.5px] transition-all duration-200 cursor-pointer font-medium ${
                activeFilter === f
                  ? 'border-[#2A5C45] text-[#2A5C45] bg-[#EAF2EE]'
                  : 'border-[#E0DDD7] text-[#5C5750] bg-white hover:border-[#A8A49C]'
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 stagger">
          {filtered.map((listing, i) => (
            <ListingCard
              key={listing.id}
              listing={listing}
              index={i}
              wide={listing.featured && i === 0}
            />
          ))}
          {filtered.length === 0 && (
            <div className="col-span-3 text-center py-20 text-[#A8A49C]">
              No properties found for this filter.
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
