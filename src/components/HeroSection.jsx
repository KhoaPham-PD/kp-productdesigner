export default function HeroSection() {
  return (
    <section data-theme-section="light" data-parallax-start="0" data-parallax-end="40" data-parallax-scroll-start="top top" data-parallax="trigger" className="hero_wrap">
      <div className="container">
        <div className="hero_wrap-inner">
          <div className="hero_text-wrap">
            <div id="layout-hero-copy" className="hero_text-wrap_inner">
              <h1 data-split-reveal="lines" data-split="hero" className="hero-text">
                <span className="hero-headline">
{"Designing digital products that "}
                  <span className="hero-headline-muted">connect</span>
{" user needs "}
                  <span className="hero-headline-muted">with</span>
{" business goals."}
                </span>
                <br />
                <br />
                <span className="hero-description">Product Designer with nearly 6 years of experience designing digital products end-to-end, helping teams build experiences that work for both users and business goals.</span>
              </h1>
            </div>
          </div>
          <div data-parallax="target" className="hero-svg_wrapper">
            <div className="bottom_hero_text-wrap">
              <div id="layout-hero-location" className="bottom_footer-a">Product designer based in Ho Chi Minh City</div>
            </div>
            <div className="footer_divider"></div>
            <div className="logo_hero-wrapper">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 200" role="img" aria-label="Khoa Pham" className="khoa-wordmark">
                <text x="0" y="165" textLength="990" lengthAdjust="spacingAndGlyphs">Khoa Pham</text>
              </svg>
            </div>
          </div>
        </div>
      </div>
      <div data-shutter-direction="wave" data-rows-mobile="6" data-shutter-scroll-transition="" data-rows="16" data-rows-tablet="10" className="shutter-scroll-transition"></div>
      <svg width="0" height="0" aria-hidden="true" focusable="false" style={{ position: 'absolute' }}>
        <defs>
          <filter id="hero-mobile-background-contrast" colorInterpolationFilters="sRGB">
            <feComponentTransfer>
              <feFuncR type="linear" slope="1.8" intercept="-.756078" />
              <feFuncG type="linear" slope="1.8" intercept="-.737255" />
              <feFuncB type="linear" slope="1.8" intercept="-.693333" />
            </feComponentTransfer>
          </filter>
        </defs>
      </svg>
      <div data-us-disablemobile="true" data-us-project-src="/vendor/6ab2613ff3b200149db78bf8_flow_gradient_remix_scene.json.txt" data-us-scale="1" data-us-dpi="1" data-us-lazyload="false" className="unicorn_scene-wrap"></div>
    </section>
  )
}
