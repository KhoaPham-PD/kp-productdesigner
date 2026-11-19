import Icon from './PortfolioIcon';
import { pages, jobs, careerProjects } from '../../data/portfolio';
import useHomeNavigation from './hooks/useHomeNavigation';
import useProjectChroma from './hooks/useProjectChroma';
import useHomeLineReveal from './hooks/useHomeLineReveal';
import useAvatarReveal from './hooks/useAvatarReveal';
import useHeroMotion from './hooks/useHeroMotion';
import useSectionMotion from './hooks/useSectionMotion';
import useFooterReveal from './hooks/useFooterReveal';
import useCareerRowReveal from './hooks/useCareerRowReveal';
import useMenuTransition from './hooks/useMenuTransition';
import ContactFlipLink from './components/ContactFlipLink';
import MenuToggleIcon from './components/MenuToggleIcon';
import { useLayoutEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import avatar from '../../assets/images/home/optimized/avatar.webp';
import './home.css';
import { usePageTransition } from '../../components/transitions/transition-context';


export default function Home() {
  const location = useLocation();
  const transitionTo = usePageTransition();
  const initialPanel = useRef(location.hash === '#career-journey' ? 2 : 0);
  const root = useRef(null);
  const track = useRef(null);
  const goToRef = useRef(() => {});
  const menuButton = useRef(null);
  const menuClose = useRef(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState(0);
  useMenuTransition(root, menuOpen);


  useLayoutEffect(() => {
    if (!menuOpen) return;
    const trigger = menuButton.current;
    menuClose.current?.focus({ preventScroll: true });
    return () => trigger?.focus({ preventScroll: true });
  }, [menuOpen]);



  useHomeNavigation({ root, track, goToRef, initialPanel, setActive });
  useProjectChroma(root);
  useProjectChroma(root, null, '.portfolio-placeholder', 'has-avatar-chroma', 400);
  useHomeLineReveal(root);
  useAvatarReveal(root);
  useHeroMotion(root);
  useSectionMotion(root);
  useFooterReveal(root);
  useCareerRowReveal(root);

  function navigate(index) {
    setMenuOpen(false);
    goToRef.current(index);
  }
  function footer() {
    return <footer className="portfolio-footer">
      <div className="portfolio-contact">
        <ContactFlipLink href="mailto:khoapham241@gmail.com">khoapham241@gmail.com</ContactFlipLink>
        <ContactFlipLink href="tel:0764157008">076 415 7008</ContactFlipLink>
        <ContactFlipLink href="https://www.linkedin.com/in/khoa-pham-933732252/">Linkedin</ContactFlipLink>
      </div>
      <span className="portfolio-next"><span className="portfolio-next-label"><span className="portfolio-inline-mask"><span className="portfolio-inline-line">scroll to explore</span></span></span> <Icon name="arrow-right" /></span>
    </footer>;
  }
  return <main ref={root} className={`portfolio-home${menuOpen ? ' portfolio-home--menu-open' : ''}`} tabIndex={0} aria-label="Khoa Pham portfolio" onKeyDownCapture={event => {
    if (!menuOpen) return;
    if (event.key === 'Escape') { event.preventDefault(); setMenuOpen(false); }
    if (event.key === 'Tab') {
      const controls = [...root.current.querySelectorAll('.portfolio-navigation button')];
      const first = controls[0];
      const last = controls[controls.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    }
  }}>
    <div className="portfolio-sticky">
      <aside className="portfolio-rail">
        <ContactFlipLink as="button" type="button" ref={menuButton} className="portfolio-menu-button" textClassName="floating-nav-label" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen} aria-controls="portfolio-navigation" onClick={() => setMenuOpen(value => !value)} prefix={<MenuToggleIcon open={menuOpen} />}>Menu</ContactFlipLink>
      </aside>
      <div id="portfolio-navigation" className="portfolio-navigation" role="dialog" aria-modal={menuOpen || undefined} aria-hidden={!menuOpen} inert={!menuOpen} aria-label="Portfolio navigation">
        <ContactFlipLink as="button" type="button" ref={menuClose} className="portfolio-menu-close" onClick={() => setMenuOpen(false)} aria-label="Close menu" prefix={<MenuToggleIcon open={menuOpen} />}>Close</ContactFlipLink>
        <nav className="portfolio-menu-links" aria-label="Portfolio sections">
          {pages.map((label, index) => <ContactFlipLink as="button" type="button" className="portfolio-menu-link" reveal textClassName="portfolio-menu-label" key={label} aria-current={active === index ? 'page' : undefined} onClick={() => navigate(index)} prefix={<span className="portfolio-menu-number" aria-hidden="true">0{index + 1}.</span>}>{label}</ContactFlipLink>)}
        </nav>
      </div>
      <div className="portfolio-viewport" inert={menuOpen} tabIndex={0} aria-label="Portfolio sections">
        <div ref={track} className="portfolio-track">
          <section className="portfolio-panel portfolio-intro" data-panel="0" aria-labelledby="portfolio-title">
            <div className="portfolio-hero-atmosphere" aria-hidden="true"><div className="portfolio-hero-flow"><div className="portfolio-hero-cloud portfolio-hero-cloud--warm" /><div className="portfolio-hero-cloud portfolio-hero-cloud--ink" /></div></div>
            <div className="portfolio-hero-body">
              <div className="portfolio-heading"><h1 id="portfolio-title" aria-label="KHOA PHAM"><span className="portfolio-name-mask" aria-hidden="true"><span className="portfolio-name-line">KHOA</span></span><span className="portfolio-name-mask" aria-hidden="true"><span className="portfolio-name-line">PHAM</span></span></h1><p>Product Designer</p></div>
              <div className="portfolio-intro-copy"><p>Product Designer based in Ho Chi Minh City - turning complex problems into simple, intuitive experiences.</p><div className="portfolio-placeholder"><img src={avatar} alt="Chân dung Khoa Pham" /><img className="portfolio-avatar-color" src={avatar} alt="" aria-hidden="true" /></div></div>
            </div>
            {footer()}
            <div className="portfolio-section-shutter" aria-hidden="true">{Array.from({ length: 16 }, (_, index) => <span key={index} />)}</div>
          </section>
          <section className="portfolio-panel portfolio-about" data-panel="1" aria-labelledby="about-title">
            <div className="portfolio-about-body">
              <div className="portfolio-about-image"><div className="portfolio-placeholder"><img src={avatar} alt="Chân dung Khoa Pham" /><img className="portfolio-avatar-color" src={avatar} alt="" aria-hidden="true" /></div></div>
              <div className="portfolio-about-copy">
                <h2 id="about-title">About Me</h2>
                <p className="portfolio-bio" lang="en">Hi, I'm Khoa. I'm a Product Designer with over 6 years of experience designing digital products for web and mobile. I focus on creating simple, clear and easy-to-use experiences.</p>
                <blockquote>“Less is more”</blockquote>
              </div>
            </div>
            <div className="portfolio-section-shutter portfolio-section-shutter--dark" aria-hidden="true">{Array.from({ length: 16 }, (_, index) => <span key={index} />)}</div>
          </section>
          <section className="portfolio-panel portfolio-journey" id="career-journey" data-panel="2" aria-labelledby="journey-title">
                <div className="portfolio-journey-body">
                  <h2 id="journey-title"><span className="portfolio-career-heading-mask"><span className="portfolio-career-heading-line">Career Journey</span></span></h2>
                  <div className="portfolio-jobs">{jobs.map(([start, end, , company]) => <div className="portfolio-job" key={company} aria-label={company}>
                    <div className="portfolio-job-meta">
                      <p className="portfolio-dates"><span>{start}</span><span className="portfolio-date-divider" aria-hidden="true"><span className="portfolio-inline-mask"><span className="portfolio-inline-line"><Icon name="divider" /></span></span></span><span>{end}</span></p>
                      <p className="portfolio-job-company">{company}</p>
                    </div>
                    <div className="portfolio-job-projects"><div className="portfolio-job-projects-inner">
                      <ul aria-label={`Projects at ${company}`}>
                        {careerProjects.filter(([projectCompany]) => projectCompany === company).map(([, title, path, banner]) => <li key={path}><Link className="portfolio-job-project-link" to={path} onClick={event => {
                          if (!transitionTo || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
                          event.preventDefault();
                          transitionTo(path, 'project');
                        }}>
                          <span className="portfolio-project portfolio-job-project" aria-hidden="true" style={{ '--project-image': `url("${banner}")` }} />
                          <div className="portfolio-project-title"><h3>{title}</h3></div>
                        </Link></li>)}
                      </ul>
                    </div></div>
                  </div>)}</div>
                </div>
          </section>
        </div>
      </div>
    </div>
  </main>;
}
