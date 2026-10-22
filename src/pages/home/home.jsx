import Icon from './PortfolioIcon';
import { pages, jobs, careerProjects } from '../../data/portfolio';
import useHomeNavigation from './hooks/useHomeNavigation';
import CareerProjectPreview from './CareerProjectPreview';
import useHomePanelReveals from './hooks/useHomePanelReveals';
import { useLayoutEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import avatar from '../../assets/images/avt.webp';
import './home.css';


export default function Home() {
  const location = useLocation();
  const initialPanel = useRef(location.hash === '#career-journey' ? 2 : 0);
  const root = useRef(null);
  const track = useRef(null);
  const jobsRef = useRef(null);
  const goToRef = useRef(() => {});
  const menuButton = useRef(null);
  const menuClose = useRef(null);
  const revealPanel = useRef(() => {});
  const currentPanel = useRef(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [instantMenuClose, setInstantMenuClose] = useState(false);
  const [active, setActive] = useState(0);


  useLayoutEffect(() => {
    if (!menuOpen) return;
    const trigger = menuButton.current;
    menuClose.current?.focus({ preventScroll: true });
    return () => trigger?.focus({ preventScroll: true });
  }, [menuOpen]);

  useHomePanelReveals({ root, revealPanel, currentPanel });


  useHomeNavigation({ root, track, goToRef, revealPanel, currentPanel, initialPanel, setActive });

  function navigate(index, instant = false) {
    setInstantMenuClose(instant);
    setMenuOpen(false);
    goToRef.current(index, !instant);
  }
  function footer() {
    return <footer className="portfolio-footer">
      <div className="portfolio-contact">
        <a href="mailto:khoapham241@gmail.com">khoapham241@gmail.com</a>
        <a href="tel:0764157008">076 415 7008</a>
        <a href="https://www.linkedin.com/in/khoa-pham-933732252/">Linkedin</a>
      </div>
      <span className="portfolio-next">scroll to explore <Icon name="arrow-right" /></span>
    </footer>;
  }
  return <main ref={root} className={`portfolio-home${menuOpen ? ' portfolio-home--menu-open' : ''}${instantMenuClose && !menuOpen ? ' portfolio-home--menu-instant-close' : ''}`} tabIndex={0} aria-label="Khoa Pham portfolio" onKeyDownCapture={event => {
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
        <button ref={menuButton} className="portfolio-menu-button" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen} aria-controls="portfolio-navigation" onClick={() => { setInstantMenuClose(false); setMenuOpen(!menuOpen); }}><Icon name={menuOpen ? 'menu-close' : 'menu'} /><span className="floating-nav-label">Menu</span></button>
      </aside>
      <div id="portfolio-navigation" className="portfolio-navigation" role="dialog" aria-modal={menuOpen || undefined} aria-hidden={!menuOpen} inert={!menuOpen} aria-label="Portfolio navigation">
        <button ref={menuClose} className="portfolio-menu-close" onClick={() => setMenuOpen(false)} aria-label="Close menu"><Icon name="menu-close" /><span>Close</span></button>
        <nav className="portfolio-menu-links" aria-label="Portfolio sections">
          {pages.map((label, index) => <button className="portfolio-menu-link" key={label} aria-current={active === index ? 'page' : undefined} onClick={() => navigate(index, true)}><span className="portfolio-menu-number">0{index + 1}.</span><span className="portfolio-menu-label">{label}</span></button>)}
        </nav>
      </div>
      <div className="portfolio-viewport" inert={menuOpen} tabIndex={0} aria-label="Portfolio sections">
        <div ref={track} className="portfolio-track">
          <section className="portfolio-panel portfolio-intro" data-panel="0" aria-labelledby="portfolio-title">
            <div className="portfolio-hero-body">
              <div className="portfolio-heading"><h1 id="portfolio-title">KHOA<br />PHAM</h1><p>Product Designer</p></div>
              <div className="portfolio-intro-copy"><p>Product Designer based in Ho Chi Minh City - turning complex problems into simple, intuitive experiences.</p><div className="portfolio-placeholder"><img src={avatar} alt="Chân dung Khoa Pham" /></div></div>
            </div>
            {footer()}
          </section>
          <section className="portfolio-panel portfolio-about" data-panel="1" aria-labelledby="about-title">
            <div className="portfolio-about-body">
              <div className="portfolio-about-image"><div className="portfolio-placeholder"><img src={avatar} alt="Chân dung Khoa Pham" /></div></div>
              <div className="portfolio-about-copy">
                <h2 id="about-title">About Me</h2>
                <p className="portfolio-bio" lang="en">Hi, I'm Khoa. I'm a Product Designer with over 6 years of experience designing digital products for web and mobile. I focus on creating simple, clear and easy-to-use experiences.</p>
                <blockquote>“Less is more”</blockquote>
              </div>
            </div>
          </section>
          <section className="portfolio-panel portfolio-journey" id="career-journey" data-panel="2" aria-labelledby="journey-title">
                <div className="portfolio-journey-body">
                  <h2 id="journey-title">Career Journey</h2>
                  <div className="portfolio-jobs" ref={jobsRef}>{jobs.map(([start, end, , company]) => <div className="portfolio-job" key={company} aria-label={company}>
                    <div className="portfolio-job-meta">
                      <p className="portfolio-dates"><span>{start}</span><Icon name="divider" /><span>{end}</span></p>
                      <p className="portfolio-job-company">{company}</p>
                    </div>
                    <div className="portfolio-job-projects"><div className="portfolio-job-projects-inner">
                      <ul aria-label={`Projects at ${company}`}>
                        {careerProjects.filter(([projectCompany]) => projectCompany === company).map(([, title, path, banner]) => <li key={path}><Link className="portfolio-project portfolio-job-project" to={path} data-preview-image={banner}>
                          <h3>{title}</h3>
                          <Icon name="arrow-up-right" className="portfolio-job-project-arrow" />
                        </Link></li>)}
                      </ul>
                    </div></div>
                  </div>)}</div>
                </div>
          </section>
        </div>
      </div>
    </div>
    <CareerProjectPreview jobsRef={jobsRef} />
  </main>;
}
