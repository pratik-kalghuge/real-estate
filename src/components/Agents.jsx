import { useRef, useEffect } from 'react';
import { Phone, MessageSquare } from 'lucide-react';
import { agents } from '../data/index.js';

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

function AgentCard({ agent, index }) {
  const ref = useReveal();
  return (
    <div
      ref={ref}
      className="reveal group border border-[#E0DDD7] rounded-2xl overflow-hidden bg-white hover:shadow-xl hover:-translate-y-2 transition-all duration-300 text-center"
      style={{ transitionDelay: `${index * 0.1}s` }}
    >
      <div className="card-img-zoom">
        <img
          src={agent.image}
          alt={agent.name}
          className="w-full h-64 object-cover object-top"
          loading="lazy"
        />
      </div>
      <div className="p-5">
        <div className="font-serif text-[20px] font-normal text-[#1C1B18] mb-0.5">{agent.name}</div>
        <div className="text-[11px] font-semibold text-[#2A5C45] tracking-widest uppercase mb-4">{agent.role}</div>

        {/* Stats row */}
        <div className="flex justify-center gap-7 mb-5">
          {[
            { val: agent.sales, label: 'Sales' },
            { val: agent.exp,   label: 'Exp.'  },
            { val: agent.rating + '★', label: 'Rating' },
          ].map(s => (
            <div key={s.label}>
              <span className="font-serif text-[22px] font-normal text-[#2A5C45] block">{s.val}</span>
              <span className="text-[10px] text-[#A8A49C] tracking-widest uppercase">{s.label}</span>
            </div>
          ))}
        </div>

        <div className="flex justify-center gap-2">
          <a href="#contact" className="flex items-center gap-1.5 px-4 py-2 border border-[#E0DDD7] rounded-lg text-[12px] text-[#5C5750] no-underline hover:border-[#2A5C45] hover:text-[#2A5C45] transition-all">
            <MessageSquare size={12} /> Message
          </a>
          <a href="tel:+919876543210" className="flex items-center gap-1.5 px-4 py-2 bg-[#2A5C45] rounded-lg text-[12px] text-white font-medium no-underline hover:bg-[#1f4733] transition-all">
            <Phone size={12} /> Call Now
          </a>
        </div>
      </div>
    </div>
  );
}

export default function Agents() {
  const headerRef = useReveal();
  return (
    <section id="agents" className="py-24 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div ref={headerRef} className="reveal flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-14">
          <div>
            <div className="text-[11px] font-semibold text-[#2A5C45] tracking-widest uppercase mb-2">Meet the Team</div>
            <h2 className="font-serif text-4xl md:text-5xl font-normal text-[#1C1B18]">Our Expert Agents</h2>
            <p className="text-[#5C5750] mt-3 max-w-sm text-[15px]">Seasoned professionals who know the market.</p>
          </div>
          <a href="#" className="text-[14px] font-medium text-[#2A5C45] no-underline flex items-center gap-1.5 hover:gap-3 transition-all group whitespace-nowrap">
            View All Agents <span className="group-hover:translate-x-1 transition-transform inline-block">→</span>
          </a>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 stagger">
          {agents.map((a, i) => <AgentCard key={a.id} agent={a} index={i} />)}
        </div>
      </div>
    </section>
  );
}
