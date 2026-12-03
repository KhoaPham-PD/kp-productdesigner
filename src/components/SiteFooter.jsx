export default function SiteFooter({ homePath = '/', dark = false }) {
  return (
    <div className="faq_footer-main">
      <footer id="contact" data-theme-section={dark ? 'dark' : 'light'} data-footer-parallax="" className={dark ? 'footer-wrap footer-wrap--dark' : 'footer-wrap'}>
        <footer data-footer-parallax-inner="" className="footer">
          <div className="footer__links-row">
            <div id="layout-footer-contact" className="footer__col">
              <div className="footer__links">
                <a data-underline-link="" href={`${homePath}#top`} className="footer_a">Home</a>
                <a data-underline-link="" href={`${homePath}#about`} className="footer_a">About Me</a>
                <a data-underline-link="" href={`${homePath}#career-journey`} className="footer_a">Career Journey</a>
              </div>
            </div>
            <div id="layout-footer-social" className="footer__col">
              <div className="footer__links">
                <a data-underline-link="" href="https://www.linkedin.com/in/khoa-pham-933732252/" target="_blank" className="footer_link-wrap inline-link">
                  <div className="footer_a">LinkedIn</div>
                  <svg xmlns="http://www.w3.org/2000/svg" width="100%" viewBox="0 0 11 11" fill="none" className="svg-7">
                    <path d="M1.24993 10.5245L-9.14435e-06 9.27457L7.49961 1.77495L0.624959 1.77495L0.624959 3.99351e-05L10.5245 4.06895e-05L10.5245 9.89954L8.74954 9.89954L8.74954 3.02489L1.24993 10.5245Z" fill="currentColor" className="path-6"></path>
                  </svg>
                </a>
              </div>
            </div>
            <div id="layout-footer-location" className="footer__col">
              <div className="footer__links">
                <a data-underline-link="" href="mailto:khoapham241@gmail.com" className="footer_link-wrap inline-link">
                  <div className="footer_a">Email me</div>
                  <svg xmlns="http://www.w3.org/2000/svg" width="100%" viewBox="0 0 11 11" fill="none" className="svg-7">
                    <path d="M1.24993 10.5245L-9.14435e-06 9.27457L7.49961 1.77495L0.624959 1.77495L0.624959 3.99351e-05L10.5245 4.06895e-05L10.5245 9.89954L8.74954 9.89954L8.74954 3.02489L1.24993 10.5245Z" fill="currentColor" className="path-6"></path>
                  </svg>
                </a>
                <a data-underline-link="" href="tel:+84764157008" className="footer_link-wrap inline-link">
                  <div className="footer_a">076 415 7008</div>
                  <svg xmlns="http://www.w3.org/2000/svg" width="100%" viewBox="0 0 11 11" fill="none" className="svg-7">
                    <path d="M1.24993 10.5245L-9.14435e-06 9.27457L7.49961 1.77495L0.624959 1.77495L0.624959 3.99351e-05L10.5245 4.06895e-05L10.5245 9.89954L8.74954 9.89954L8.74954 3.02489L1.24993 10.5245Z" fill="currentColor" className="path-6"></path>
                  </svg>
                </a>
              </div>
            </div>
          </div>
          <div className="footer__logo-row">
            <div className="footer_divider-bottom"></div>
            <div className="logo_footer">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 200" role="img" aria-label="Khoa Pham" className="khoa-wordmark">
                <text x="0" y="165" textLength="990" lengthAdjust="spacingAndGlyphs">Khoa Pham</text>
              </svg>
            </div>
          </div>
        </footer>
        <div data-footer-parallax-dark="" className="footer-wrap__dark"></div>
      </footer>
    </div>
  )
}
