import { useState } from 'react';
import { Search } from 'lucide-react';

const tabs = ['Buy', 'Rent', 'Commercial', 'New Projects', 'Plots'];

export default function SearchBar() {
  const [activeTab, setActiveTab] = useState('Buy');

  return (
    <section id="search" className="bg-[#1C1B18] py-10 px-6">
      <div className="max-w-6xl mx-auto">

        {/* Tabs */}
        <div className="flex flex-wrap gap-2 mb-6">
          {tabs.map(t => (
            <button
              key={t}
              onClick={() => setActiveTab(t)}
              className={`px-5 py-2 rounded-full text-[13px] font-medium transition-all duration-200 border cursor-pointer ${
                activeTab === t
                  ? 'bg-white text-[#1C1B18] border-white'
                  : 'bg-transparent text-white/50 border-white/15 hover:border-white/40 hover:text-white/80'
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        {/* Search row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 items-end">
          <div className="lg:col-span-2 flex flex-col gap-1.5">
            <label className="text-[10px] font-medium text-white/40 tracking-widest uppercase">Location or Area</label>
            <input
              type="text"
              placeholder="City, locality, landmark…"
              className="bg-white/7 border border-white/12 rounded-lg px-4 py-3 text-white text-[14px] placeholder:text-white/30 focus:border-white/40 transition-colors"
              style={{ background: 'rgba(255,255,255,0.07)' }}
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] font-medium text-white/40 tracking-widest uppercase">Property Type</label>
            <select
              className="rounded-lg px-4 py-3 text-[14px] text-white cursor-pointer border transition-colors appearance-none"
              style={{ background: 'rgba(255,255,255,0.07)', borderColor: 'rgba(255,255,255,0.12)', color: 'rgba(255,255,255,0.85)' }}
            >
              <option style={{ background: '#1C1B18' }}>All Types</option>
              <option style={{ background: '#1C1B18' }}>Apartment</option>
              <option style={{ background: '#1C1B18' }}>Villa</option>
              <option style={{ background: '#1C1B18' }}>Penthouse</option>
              <option style={{ background: '#1C1B18' }}>Commercial</option>
              <option style={{ background: '#1C1B18' }}>Plot</option>
            </select>
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] font-medium text-white/40 tracking-widest uppercase">Budget (Max)</label>
            <select
              className="rounded-lg px-4 py-3 text-[14px] cursor-pointer border transition-colors appearance-none"
              style={{ background: 'rgba(255,255,255,0.07)', borderColor: 'rgba(255,255,255,0.12)', color: 'rgba(255,255,255,0.85)' }}
            >
              <option style={{ background: '#1C1B18' }}>Any Budget</option>
              <option style={{ background: '#1C1B18' }}>Under ₹50L</option>
              <option style={{ background: '#1C1B18' }}>₹50L – ₹1Cr</option>
              <option style={{ background: '#1C1B18' }}>₹1Cr – ₹2.5Cr</option>
              <option style={{ background: '#1C1B18' }}>₹5Cr+</option>
            </select>
          </div>
          <button className="flex items-center justify-center gap-2 py-3 bg-[#2A5C45] text-white font-medium rounded-lg hover:bg-[#1f4733] transition-all duration-200 hover:-translate-y-0.5 active:scale-95 cursor-pointer border-none">
            <Search size={15} />
            Search
          </button>
        </div>
      </div>
    </section>
  );
}
