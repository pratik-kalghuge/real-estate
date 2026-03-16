const footerLinks = {
  Properties: ['Buy Property', 'Rent Property', 'Commercial', 'New Projects', 'Plots & Land'],
  Company:    ['About Novara', 'Our Agents', 'Careers', 'Contact Us'],
  Resources:  ['EMI Calculator', 'Market Reports', "Buyer's Guide", 'RERA Check', 'Home Loans'],
};

const socials = ['in', 'ig', 'fb', 'yt'];

export default function Footer() {
  return (
    <footer className="bg-[#161512] px-6 pt-16 pb-8 border-t border-white/8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 mb-14">
          {/* Brand */}
          <div>
            <div className="font-serif text-[22px] text-white mb-3">
              Novara<span className="text-[#2A5C45]">.</span>
            </div>
            <p className="text-[13px] text-white/40 leading-relaxed mb-6">
              India's trusted real estate partner for buying, selling, renting and commercial properties since 2005. RERA Registered.
            </p>
            <div className="flex gap-2">
              {socials.map(s => (
                <a key={s} href="#"
                  className="w-9 h-9 rounded-full border border-white/12 flex items-center justify-center text-[11px] font-medium text-white/40 no-underline hover:border-white/40 hover:text-white transition-all duration-200">
                  {s}
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([col, links]) => (
            <div key={col}>
              <h5 className="text-[10px] font-semibold tracking-[0.16em] uppercase text-white/35 mb-5">{col}</h5>
              <ul className="list-none flex flex-col gap-3">
                {links.map(l => (
                  <li key={l}>
                    <a href="#" className="text-[13px] text-white/50 no-underline hover:text-white transition-colors duration-200">
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="pt-6 border-t border-white/8 flex flex-col sm:flex-row justify-between items-center gap-4 flex-wrap">
          <p className="text-[12px] text-white/25">
            © 2025 Novara Realty Pvt. Ltd. All rights reserved. · RERA Reg. MH/07/2024/001234
          </p>
          <div className="flex gap-6">
            {['Privacy Policy', 'Terms of Use', 'Cookies'].map(l => (
              <a key={l} href="#" className="text-[12px] text-white/25 no-underline hover:text-white/60 transition-colors">
                {l}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
