import { useRef, useEffect, useState } from 'react';
import { Send } from 'lucide-react';

function useReveal() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { el.classList.add('visible'); obs.unobserve(el); } },
      { threshold: 0.2 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return ref;
}

export default function Newsletter() {
  const ref = useReveal();
  const [email, setEmail] = useState('');
  const [done, setDone]   = useState(false);

  const submit = e => {
    e.preventDefault();
    if (!email) return;
    setDone(true);
    setTimeout(() => { setDone(false); setEmail(''); }, 4000);
  };

  return (
    <section className="py-20 px-6 bg-[#1C1B18]">
      <div ref={ref} className="reveal max-w-2xl mx-auto text-center">
        <div className="text-[11px] font-semibold text-[#2A5C45] tracking-widest uppercase mb-3">Stay Updated</div>
        <h2 className="font-serif text-3xl md:text-4xl font-normal text-white leading-tight mb-4">
          Get New Listings Before Anyone Else
        </h2>
        <p className="text-white/50 text-[15px] mb-8">
          Join 12,000+ subscribers who receive exclusive off-market deals, market reports, and property alerts.
        </p>

        {done ? (
          <div className="text-[#2A5C45] font-medium text-[15px] py-4">
            ✓ You're subscribed! Watch your inbox for the best listings.
          </div>
        ) : (
          <form onSubmit={submit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email" value={email} onChange={e => setEmail(e.target.value)}
              placeholder="Your email address…"
              className="flex-1 bg-white/8 border border-white/15 rounded-lg px-4 py-3 text-white placeholder:text-white/35 text-[14px]"
              style={{ background: 'rgba(255,255,255,0.08)' }}
            />
            <button
              type="submit"
              className="flex items-center justify-center gap-2 px-6 py-3 bg-[#2A5C45] text-white font-medium rounded-lg hover:bg-[#1f4733] transition-all duration-200 hover:-translate-y-0.5 border-none cursor-pointer whitespace-nowrap"
            >
              <Send size={14} /> Subscribe Free
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
