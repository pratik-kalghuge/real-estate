import { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';

const links = [
  { label: 'Properties', href: '#listings' },
  { label: 'Why Us',     href: '#why'      },
  { label: 'Agents',     href: '#agents'   },
  { label: 'Reviews',    href: '#testimonials' },
  { label: 'Contact',    href: '#contact'  },
];

export default function Navbar() {
  const [scrolled, setScrolled]   = useState(false);
  const [menuOpen, setMenuOpen]   = useState(false);
  const [active,   setActive]     = useState('');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);

      // Update active link based on scroll position
      const sections = links.map(l => l.href.slice(1));
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && window.scrollY >= el.offsetTop - 120) {
          setActive('#' + sections[i]);
          break;
        }
      }
    };
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      {/* Progress bar */}
      <div id="progress-bar" style={{ width: '0%' }} />

      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-[#E0DDD7]' : 'bg-transparent'
        }`}
        style={{ height: 68 }}
      >
        <div className="max-w-7xl mx-auto px-6 h-full flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="font-serif text-xl font-normal tracking-tight text-[#1C1B18] no-underline">
            Novara<span className="text-[#2A5C45]">.</span>
          </a>

          {/* Desktop links */}
          <ul className="hidden md:flex gap-8 list-none m-0 p-0">
            {links.map(l => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className={`text-[13px] no-underline transition-colors duration-200 relative group ${
                    active === l.href ? 'text-[#2A5C45] font-medium' : 'text-[#5C5750] hover:text-[#2A5C45]'
                  }`}
                >
                  {l.label}
                  <span className={`absolute -bottom-1 left-0 h-px bg-[#2A5C45] transition-all duration-300 ${
                    active === l.href ? 'w-full' : 'w-0 group-hover:w-full'
                  }`} />
                </a>
              </li>
            ))}
          </ul>

          {/* Right side */}
          <div className="hidden md:flex items-center gap-4">
            <a href="tel:+919876543210" className="flex items-center gap-2 text-[13px] text-[#5C5750] hover:text-[#2A5C45] transition-colors no-underline">
              <Phone size={14} />
              +91 98765 43210
            </a>
            <a
              href="#contact"
              className="px-5 py-2.5 bg-[#2A5C45] text-white text-[13px] font-medium rounded-lg no-underline hover:bg-[#1f4733] transition-all duration-200 hover:-translate-y-0.5 active:scale-95"
            >
              Free Consult
            </a>
          </div>

          {/* Hamburger */}
          <button
            className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
            onClick={() => setMenuOpen(o => !o)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Mobile menu */}
        <div className={`md:hidden absolute top-full left-0 right-0 bg-white border-b border-[#E0DDD7] shadow-lg transition-all duration-300 overflow-hidden ${
          menuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}>
          <div className="px-6 py-4 flex flex-col gap-4">
            {links.map(l => (
              <a
                key={l.href}
                href={l.href}
                className="text-[15px] text-[#5C5750] hover:text-[#2A5C45] no-underline transition-colors py-1"
                onClick={() => setMenuOpen(false)}
              >
                {l.label}
              </a>
            ))}
            <a href="#contact" className="mt-2 text-center py-3 bg-[#2A5C45] text-white rounded-lg font-medium no-underline">
              Free Consult
            </a>
          </div>
        </div>
      </nav>

      {/* Scroll progress updater */}
      <ProgressUpdater />
    </>
  );
}

function ProgressUpdater() {
  useEffect(() => {
    const bar = document.getElementById('progress-bar');
    if (!bar) return;
    const onScroll = () => {
      const scrolled = window.scrollY;
      const total    = document.body.scrollHeight - window.innerHeight;
      bar.style.width = (total > 0 ? (scrolled / total) * 100 : 0) + '%';
    };
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return null;
}
