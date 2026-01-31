import React from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

gsap.registerPlugin(ScrollTrigger, SplitText);

const Hero79 = () => {
  useGSAP(() => {
    const titleSplit = SplitText.create(".hero-title2", {
      type: "chars",
    });
    
    const herotl = gsap.timeline({
      scrollTrigger: {
        trigger: ".hero-container2",
        start: "top bottom",
        end: "bottom 80%",
        scrub: true,
      },
    });
    
    herotl.from(
      titleSplit.chars,
      {
        yPercent: 200,
        stagger: 0.03,
        ease: "power2.out",
      },
      "-=0.5"
    );
  });

  return (
    <section className='min-h-dvh bg-bg z-10 overflow-x-hidden'>

    {/* <div className='h-dvh bg-amber-700'>

    </div>
    <div className='h-dvh bg-amber-300'>

    </div>
    <div className='h-dvh bg-blue-800'></div> */}
    <div className='flex-center h-dvh'>
        <div className='flex flex-col items-center'>
            <div className='flex flex-col lg:flex-row justify-center items-center h-full bg-bg z-30 hero-container2'>
                <div className='font-thunder-black text-9xl lg:text-[20rem] bg-gradient-to-b from-[#28c986] to-[#146342] bg-clip-text text-transparent hero-title2'>
                Techofes
                </div>
            <div className='font-thunder-black bg-gradient-to-b from-[#d9f2e8] to-[#7e8c86] bg-clip-text text-transparent text-9xl lg:text-[40rem]'>
                79
            </div>
            </div>
            <h2 className='text-fg m-0 p-0 text-4xl font-dm-sans hero-subtitle'>Now</h2>
        </div>
    </div>
    </section>
  );
};

export default Hero79;