import './index.css';
import Navbar       from './components/Navbar.jsx';
import Hero         from './components/Hero.jsx';
import SearchBar    from './components/SearchBar.jsx';
import Listings     from './components/Listings.jsx';
import WhyUs        from './components/WhyUs.jsx';
import Agents       from './components/Agents.jsx';
import Testimonials from './components/Testimonials.jsx';
import Contact      from './components/Contact.jsx';
import Newsletter   from './components/Newsletter.jsx';
import Footer       from './components/Footer.jsx';
import BackToTop    from './components/BackToTop.jsx';
import { useEffect } from 'react';

function ScrollProgressBar() {
  useEffect(() => {
    const bar = document.getElementById('scroll-progress');
    const onScroll = () => {
      const total = document.body.scrollHeight - window.innerHeight;
      if (bar) bar.style.width = (total > 0 ? (window.scrollY / total) * 100 : 0) + '%';
    };
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return null;
}

export default function App() {
  return (
    <>
      <div id="scroll-progress" style={{
        position: 'fixed', top: 0, left: 0, height: '3px', width: '0%', zIndex: 9999,
        background: 'linear-gradient(90deg, #2A5C45, #C47B3A)',
        transition: 'width 0.08s linear',
        pointerEvents: 'none',
      }} />
      <ScrollProgressBar />
      <Navbar />
      <Hero />
      <SearchBar />
      <Listings />
      <WhyUs />
      <Agents />
      <Testimonials />
      <Contact />
      <Newsletter />
      <Footer />
      <BackToTop />
    </>
  );
}
