import React, { useEffect } from 'react';
import Hero from '../components/Hero';
import Partners from '../components/Partners';
import Capabilities from '../components/Capabilities';
import PainPoints from '../components/PainPoints';
import Stats from '../components/Stats';
import Industries from '../components/Industries';
import CaseStudies from '../components/CaseStudies';
import AboutPreview from '../components/AboutPreview';
import Process from '../components/Process';
import Testimonials from '../components/Testimonials';
import ContactPreview from '../components/ContactPreview';

const Home = () => {
  useEffect(() => {
    // Scroll animations
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.style.opacity = '1';
          e.target.style.transform = 'translateY(0)';
        }
      });
    }, { threshold: 0.1 });

    const elementsToAnimate = document.querySelectorAll('.group, section h2, section p');
    elementsToAnimate.forEach((el) => {
      // Set initial styles for animation, except for marquee items which have their own animations
      if (!el.closest('.animate-\\[marquee_30s_linear_infinite\\]')) {
         el.style.opacity = '0';
         el.style.transform = 'translateY(24px)';
         el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
         observer.observe(el);
      }
    });

    return () => {
      elementsToAnimate.forEach((el) => observer.unobserve(el));
      observer.disconnect();
    };
  }, []);

  return (
    <>
      <Hero />
      <Partners />
      <Capabilities />
      <PainPoints />
      <Stats />
      <Industries />
      <CaseStudies />
      <AboutPreview />
      <Process />
      <Testimonials />
      <ContactPreview />
    </>
  );
};

export default Home;
