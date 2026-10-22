import { useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { createCareerHover } from './career-hover';

export default function useCareerHover() {
  const jobsRef = useRef(null);
  const controllerRef = useRef(null);
  const activeRef = useRef(null);
  const [expandedCompany, setExpandedCompany] = useState(null);

  useLayoutEffect(() => {
    const jobs = jobsRef.current;
    const rows = [...jobs.querySelectorAll('[data-career-company]')];
    const panels = rows.map(row => row.querySelector('.portfolio-job-projects'));
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let timeline;
    const context = gsap.context(() => {
      gsap.set(panels, { height: 0, autoAlpha: 0 });
    }, jobs);

    const animate = (company) => {
      activeRef.current = company;
      setExpandedCompany(company);
      timeline?.kill();
      context.add(() => {
        timeline = gsap.timeline({ defaults: {
          duration: reducedMotion.matches ? 0 : 0.42,
          ease: 'power3.out', overwrite: 'auto',
        } });
        panels.forEach((panel, index) => {
          const open = rows[index].dataset.careerCompany === company;
          timeline.to(panel, {
            height: open ? panel.firstElementChild.scrollHeight : 0,
            autoAlpha: open ? 1 : 0,
          }, 0);
          timeline.to(panel.firstElementChild, {
            y: open ? 0 : -8,
          }, 0);
        });
      });
    };
    const controller = createCareerHover(animate);
    controllerRef.current = controller;
    const companyAt = (element) => {
      const row = element?.closest?.('[data-career-company]');
      return row && jobs.contains(row) ? row.dataset.careerCompany : null;
    };
    const over = (event) => {
      if (event.pointerType === 'touch') return;
      const company = companyAt(event.target);
      if (company !== companyAt(event.relatedTarget)) controller.select(company);
    };
    const out = (event) => {
      if (event.pointerType === 'touch') return;
      const next = companyAt(event.relatedTarget);
      // Switch directly to the destination: never close everything between rows.
      if (companyAt(event.target) !== next) controller.select(next);
    };
    const blurWindow = () => controller.select(null);
    const resize = () => {
      timeline?.kill();
      context.add(() => panels.forEach((panel, index) => {
        const open = rows[index].dataset.careerCompany === activeRef.current;
        gsap.set(panel, { height: open ? panel.firstElementChild.scrollHeight : 0, autoAlpha: open ? 1 : 0 });
        gsap.set(panel.firstElementChild, { y: open ? 0 : -8 });
      }));
    };
    const observer = new ResizeObserver(resize);
    panels.forEach(panel => observer.observe(panel.firstElementChild));
    reducedMotion.addEventListener('change', resize);
    jobs.addEventListener('pointerover', over);
    jobs.addEventListener('pointerout', out);
    window.addEventListener('blur', blurWindow);
    return () => {
      controller.dispose();
      timeline?.kill();
      observer.disconnect();
      reducedMotion.removeEventListener('change', resize);
      context.revert();
      controllerRef.current = null;
      jobs.removeEventListener('pointerover', over);
      jobs.removeEventListener('pointerout', out);
      window.removeEventListener('blur', blurWindow);
    };
  }, []);

  return { jobsRef, expandedCompany, selectCompany: (company) => controllerRef.current?.select(company) };
}
