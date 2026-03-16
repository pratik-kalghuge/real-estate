import { useRef, useEffect } from 'react';
import { testimonials } from '../data/index.js';

function useReveal() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { el.classList.add('visible'); obs.unobserve(el); } },
      { threshold: 0.1 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return ref;
}

function TestiCard({ t, index }) {
  const ref = useReveal();
  return (
    <div
      ref={ref}
      className="reveal bg-white border border-[#E0DDD7] rounded-2xl p-8 hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
      style={{ transitionDelay: `${index * 0.12}s` }}
    >
      <div className="text-[#C47B3A] text-[14px] tracking-[4px] mb-4">{'★'.repeat(t.rating)}</div>
      <p className="font-serif text-[17px] italic font-normal leading-relaxed text-[#1C1B18] mb-6">
        "{t.text}"
      </p>
      <div className="flex items-center gap-3">
        <div className="w-11 h-11 rounded-full bg-[#EAF2EE] border border-[#E0DDD7] flex items-center justify-center font-serif text-[15px] text-[#2A5C45] shrink-0">
          {t.initials}
        </div>
        <div>
          <div className="text-[14px] font-medium text-[#1C1B18]">{t.name}</div>
          <div className="text-[12px] text-[#A8A49C] mt-0.5">{t.location}</div>
        </div>
      </div>
    </div>
  );
}

export default function Testimonials() {
  const headerRef = useReveal();

  return (
    <section id="testimonials" className="py-24 px-6 bg-[#F7F6F3] border-t border-[#E0DDD7]">
      <div className="max-w-7xl mx-auto">
        <div ref={headerRef} className="reveal mb-14">
          <div className="text-[11px] font-semibold text-[#2A5C45] tracking-widest uppercase mb-2">Client Stories</div>
          <h2 className="font-serif text-4xl md:text-5xl font-normal text-[#1C1B18]">What People Are Saying</h2>
          <p className="text-[#5C5750] mt-3 max-w-md text-[15px] leading-relaxed">
            Thousands of families and businesses have trusted Novara to find their perfect space.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 stagger">
          {testimonials.map((t, i) => <TestiCard key={t.id} t={t} index={i} />)}
        </div>
      </div>
    </section>
  );
}
