import React from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

gsap.registerPlugin(ScrollTrigger, SplitText);

const Hero78 = () => {
  useGSAP(() => {
    const titleSplit = SplitText.create(".hero-title1", {
      type: "chars",
    });
    
    const hertl = gsap.timeline({
      delay: 0.5,
    });
    
    hertl.from(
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
    <section className='min-h-dvh bg-[#171717] z-10 overflow-x-hidden'>

    {/* <div className='h-dvh bg-amber-700'>

    </div>
    <div className='h-dvh bg-amber-300'>

    </div>
    <div className='h-dvh bg-blue-800'></div> */}
    <div className='flex-center h-dvh'>
        <div className='flex flex-col items-center'>
            <div className='flex flex-col lg:flex-row justify-center items-center h-full bg-[#171717] z-30 hero-container'>
                <div className='font-thunder-black text-9xl lg:text-[20rem] bg-gradient-to-b from-[#ffc400] to-[#4c3600] bg-clip-text text-transparent hero-title1'>
                Techofes
                </div>
            <div className='font-thunder-black bg-gradient-to-b from-[#f2eed9] to-[#d0cf89] bg-clip-text text-transparent text-9xl lg:text-[40rem]'>
                78
            </div>
            </div>
            <h2 className='text-fg m-0 p-0 text-4xl font-dm-sans hero-subtitle'>previously...</h2>
        </div>
    </div>
    </section>
  );
};

export default Hero78;