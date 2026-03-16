import { useRef, useEffect, useState } from 'react';
import { MapPin, Phone, Mail, CheckCircle } from 'lucide-react';

function useReveal(dir = '') {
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

const contactDetails = [
  { icon: MapPin, label: 'Office', value: '4th Floor, Prestige Tower, MG Road, Pune 411001' },
  { icon: Phone,  label: 'Phone',  value: '+91 11111 11111' },
  { icon: Mail,   label: 'Email',  value: 'hello@novara.in' },
];

export default function Contact() {
  const leftRef  = useReveal();
  const rightRef = useReveal();
  const [sent, setSent]   = useState(false);
  const [form, setForm]   = useState({ firstName: '', lastName: '', email: '', phone: '', intent: 'Buy a Property', type: 'Any Type', budget: '', message: '', consent: false });

  const handleChange = e => {
    const { name, value, type, checked } = e.target;
    setForm(f => ({ ...f, [name]: type === 'checkbox' ? checked : value }));
  };

  const handleSubmit = e => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 4000);
  };

  const inputClass = "w-full bg-[#F7F6F3] border border-[#E0DDD7] rounded-lg px-4 py-3 text-[14px] text-[#1C1B18] placeholder:text-[#A8A49C] transition-all duration-200";

  return (
    <section id="contact" className="py-24 px-6 bg-white">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">

        {/* Left */}
        <div ref={leftRef} className="reveal-left">
          <div className="text-[11px] font-semibold text-[#2A5C45] tracking-widest uppercase mb-3">Get in Touch</div>
          <h2 className="font-serif text-4xl md:text-5xl font-normal text-[#1C1B18] leading-tight mb-5">
            Let's find your<br />
            <em className="italic text-[#2A5C45]">perfect space</em>
          </h2>
          <p className="text-[15px] text-[#5C5750] leading-relaxed mb-10 max-w-sm">
            Whether you're buying, renting, selling or investing — our advisors are ready to help. We'll be in touch within 2 hours.
          </p>

          <div className="flex flex-col gap-0 divide-y divide-[#E0DDD7]">
            {contactDetails.map(({ icon: Icon, label, value }) => (
              <div key={label} className="flex items-start gap-4 py-5">
                <div className="w-10 h-10 rounded-full border border-[#E0DDD7] flex items-center justify-center text-[#2A5C45] shrink-0 mt-0.5">
                  <Icon size={15} strokeWidth={1.8} />
                </div>
                <div>
                  <div className="text-[10px] font-semibold tracking-widest uppercase text-[#A8A49C] mb-1">{label}</div>
                  <div className="text-[15px] font-medium text-[#1C1B18]">{value}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Map thumbnail */}
          <div className="mt-8 rounded-2xl overflow-hidden border border-[#E0DDD7]">
            <img
              src="https://images.unsplash.com/photo-1524661135-423995f22d0b?w=700&q=80"
              alt="Map view of Pune"
              className="w-full h-44 object-cover"
            />
          </div>
        </div>

        {/* Right — Form */}
        <div ref={rightRef} className="reveal-right">
          {sent ? (
            <div className="flex flex-col items-center justify-center text-center py-20 gap-4">
              <div className="w-16 h-16 rounded-full bg-[#EAF2EE] flex items-center justify-center">
                <CheckCircle size={32} className="text-[#2A5C45]" />
              </div>
              <h3 className="font-serif text-2xl text-[#1C1B18]">Message Sent!</h3>
              <p className="text-[#5C5750] text-[15px] max-w-xs">
                Thanks for reaching out. Our team will get back to you within 2 hours.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-[11px] font-semibold tracking-widest uppercase text-[#A8A49C]">First Name</label>
                  <input name="firstName" value={form.firstName} onChange={handleChange} placeholder="Pratik" className={inputClass} />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-[11px] font-semibold tracking-widest uppercase text-[#A8A49C]">Last Name</label>
                  <input name="lastName" value={form.lastName} onChange={handleChange} placeholder="Kalghuge" className={inputClass} />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-[11px] font-semibold tracking-widest uppercase text-[#A8A49C]">Email</label>
                  <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="you@example.com" className={inputClass} />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-[11px] font-semibold tracking-widest uppercase text-[#A8A49C]">Phone</label>
                  <input name="phone" type="tel" value={form.phone} onChange={handleChange} placeholder="+91 XXXXX XXXXX" className={inputClass} />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-[11px] font-semibold tracking-widest uppercase text-[#A8A49C]">I'm Looking To</label>
                <select name="intent" value={form.intent} onChange={handleChange} className={inputClass + ' cursor-pointer appearance-none'}>
                  {['Buy a Property','Rent a Property','Sell My Property','Invest in Real Estate','Commercial Space'].map(o => (
                    <option key={o}>{o}</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-[11px] font-semibold tracking-widest uppercase text-[#A8A49C]">Property Type</label>
                  <select name="type" value={form.type} onChange={handleChange} className={inputClass + ' cursor-pointer appearance-none'}>
                    {['Any Type','Apartment','Villa','Penthouse','Commercial','Plot'].map(o => (
                      <option key={o}>{o}</option>
                    ))}
                  </select>
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-[11px] font-semibold tracking-widest uppercase text-[#A8A49C]">Budget</label>
                  <select name="budget" value={form.budget} onChange={handleChange} className={inputClass + ' cursor-pointer appearance-none'}>
                    {['Select range','Under ₹50L','₹50L – ₹1Cr','₹1Cr – ₹2.5Cr','₹2.5Cr – ₹5Cr','₹5Cr+'].map(o => (
                      <option key={o}>{o}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-[11px] font-semibold tracking-widest uppercase text-[#A8A49C]">Message (Optional)</label>
                <textarea
                  name="message" value={form.message} onChange={handleChange}
                  rows={4} placeholder="Tell us your ideal location, size, must-haves…"
                  className={inputClass + ' resize-none'}
                />
              </div>

              <label className="flex items-start gap-3 cursor-pointer">
                <input type="checkbox" name="consent" checked={form.consent} onChange={handleChange}
                  className="mt-1 accent-[#2A5C45] w-4 h-4 shrink-0" />
                <span className="text-[13px] text-[#5C5750] leading-relaxed">
                  I agree to be contacted by Novara regarding my enquiry. Your data is never shared with third parties.
                </span>
              </label>

              <button
                type="submit"
                className="mt-2 py-4 bg-[#2A5C45] text-white font-medium rounded-lg hover:bg-[#1f4733] transition-all duration-200 hover:-translate-y-0.5 active:scale-95 text-[14px] tracking-wide cursor-pointer border-none"
              >
                Send Enquiry →
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
