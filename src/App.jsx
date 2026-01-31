import React from 'react'
import Number from './components/Number'
import { useGSAP } from '@gsap/react'
import { ScrollSmoother, ScrollTrigger } from "gsap/all";
import Hero78 from "./components/Hero78"
import gsap from 'gsap';
import Timer from './components/Timer';
import Theme from './components/Theme';
import Hero79 from './components/Hero79';
import Hscroll from './components/Hscroll';

gsap.registerPlugin(ScrollTrigger,ScrollSmoother)

const App = () => {

  const menuItems = [
  { label: 'Home', ariaLabel: 'Go to home page', link: '/' },
  { label: 'About', ariaLabel: 'Learn about us', link: '/about' },
  { label: 'Services', ariaLabel: 'View our services', link: '/services' },
  { label: 'Contact', ariaLabel: 'Get in touch', link: '/contact' }
];

const socialItems = [
  { label: 'Twitter', link: 'https://twitter.com' },
  { label: 'GitHub', link: 'https://github.com' },
  { label: 'LinkedIn', link: 'https://linkedin.com' }
];

  useGSAP(() => {
    ScrollSmoother.create({
      smooth: 3,
      effects: true,
    });
  });

  return (
    <main className='overflow-hidden'>
    
    <div id="smooth-wrapper">
        <div id="smooth-content">
          <div>
            <Timer />
            <Hero79 className="z-30"/>  
           <Hscroll />
            {/* <Day0 /> */}
          </div>
          {/* <Theme /> */}
        </div>
      </div>
    </main>
  )
}

export default App