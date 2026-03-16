import { useRef, useEffect } from 'react';
import { Home, Clock, ShieldCheck, Users } from 'lucide-react';

const reasons = [
  {
    icon: Home,
    title: '5,000+ Listings',
    desc: 'From cosy apartments to sprawling estates — our database is updated daily with verified, exclusive properties.',
  },
  {
    icon: Clock,
    title: 'Faster Closings',
    desc: 'Our streamlined process, legal experts, and financial partners get you from offer to ownership in record time.',
  },
  {
    icon: ShieldCheck,
    title: 'Verified Properties',
    desc: 'Every listing undergoes thorough legal due diligence — RERA registered, title-verified, and inspection-ready.',
  },
  {
    icon: Users,
    title: 'Expert Agents',
    desc: 'Our award-winning team brings decades of combined market expertise and an unwavering commitment to you.',
  },
];

function useReveal() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { el.classList.add('visible'); obs.unobserve(el); } },
      { threshold: 0.12 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return ref;
}

function Card({ reason, index }) {
  const ref = useReveal();
  const Icon = reason.icon;

  return (
    <div
      ref={ref}
      className="reveal group p-10 border border-[#E0DDD7] bg-white hover:bg-[#F7F6F3] rounded-2xl transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
      style={{ transitionDelay: `${index * 0.1}s` }}
    >
      <div className="w-12 h-12 rounded-full border border-[#E0DDD7] flex items-center justify-center mb-7 text-[#2A5C45] group-hover:bg-[#EAF2EE] group-hover:border-[#2A5C45] transition-all duration-300">
        <Icon size={20} strokeWidth={1.5} />
      </div>
      <h3 className="font-serif text-[22px] font-normal text-[#1C1B18] mb-3">{reason.title}</h3>
      <p className="text-[14px] text-[#5C5750] leading-relaxed">{reason.desc}</p>
    </div>
  );
}

export default function WhyUs() {
  const headerRef = useReveal();

  return (
    <section id="why" className="py-24 px-6 bg-[#F7F6F3] border-t border-b border-[#E0DDD7]">
      <div className="max-w-7xl mx-auto">
        <div ref={headerRef} className="reveal max-w-xl mb-14">
          <div className="text-[11px] font-semibold text-[#2A5C45] tracking-widest uppercase mb-2">Our Promise</div>
          <h2 className="font-serif text-4xl md:text-5xl font-normal text-[#1C1B18] leading-tight">Why Choose Novara</h2>
          <p className="text-[#5C5750] mt-4 text-[15px] leading-relaxed">
            We go beyond transactions — building lasting relationships through trust, expertise, and genuine care.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 stagger">
          {reasons.map((r, i) => <Card key={r.title} reason={r} index={i} />)}
        </div>
      </div>
    </section>
  );
}
