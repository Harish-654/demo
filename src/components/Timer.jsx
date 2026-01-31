import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import './Timer.css';

gsap.registerPlugin(ScrollTrigger);

const Timer = () => {
  useGSAP(() => {
    const heroTl = gsap.timeline({
      scrollTrigger: {
        trigger: ".timer-container",
        start: "1% top", // Adjusted for better trigger point
        end: "bottom top",
        scrub: true,
      },
    });
    
    heroTl.to(".timer-container", {
      rotate: 7,
      scale: 0.9,
      yPercent: 30,
      ease: "power1.inOut",
    });
  });

  // Rest of your code remains the same...
  // --- Countdown Logic ---
  const calculateTimeLeft = () => {
    const difference = +new Date("2026-02-14T00:00:00") - +new Date();
    let timeLeft = { days: "00", hours: "00", mins: "00", secs: "00" };

    if (difference > 0) {
      timeLeft = {
        days: String(Math.floor(difference / (1000 * 60 * 60 * 24))).padStart(2, "0"),
        hours: String(Math.floor((difference / (1000 * 60 * 60)) % 24)).padStart(2, "0"),
        mins: String(Math.floor((difference / 1000 / 60) % 60)).padStart(2, "0"),
        secs: String(Math.floor((difference / 1000) % 60)).padStart(2, "0"),
      };
    }
    return timeLeft;
  };

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

  useEffect(() => {
    const timer = setInterval(() => setTimeLeft(calculateTimeLeft()), 1000);
    return () => clearInterval(timer);
  }, []);

  const timerVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: { opacity: 1, y: 0, transition: { delay: 0.5, duration: 0.8, ease: "easeOut" } },
  };

  return (
    <section className='bg-bg overflow-hidden'>
    <div className='timer-container -z-30'>
    <div className="timer-section bg-fg font-dm-sans">
      <motion.div
        className="timer-countdown-container text-bg"
        variants={timerVariants}
        initial="hidden"
        animate="visible"
      >
        <div className="timer-time-block">
          <span className="number">{timeLeft.days}</span>
          <span className="label">Days</span>
        </div>
        <div className="timer-time-block">
          <span className="number">{timeLeft.hours}</span>
          <span className="label">Hours</span>
        </div>
        <div className="timer-time-block">
          <span className="number">{timeLeft.mins}</span>
          <span className="label">Minutes</span>
        </div>
        <div className="timer-time-block">
          <span className="number">{timeLeft.secs}</span>
          <span className="label">Seconds</span>
        </div>
      </motion.div>
    </div>
    </div>
    </section>
  );
};

export default Timer;
