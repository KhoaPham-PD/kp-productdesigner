export default function PageLoader() {
  return (
    <div data-load-wrap="" className="loader">
      <div data-load-bg="" className="loader__bg">
        <div data-load-progress="" className="loader__bg-bar"></div>
      </div>
      <div data-load-container="" className="loader__container">
        <div className="loader__logo-wrap">
          <div className="loader__logo-item is--base">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 2400 650" role="img" aria-label="Welcome" className="khoa-wordmark">
              <text x="1200" y="480" textAnchor="middle">Welcome</text>
            </svg>
          </div>
          <div data-load-logo="" className="loader__logo-item is--top">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 2400 650" role="img" aria-label="Welcome" className="khoa-wordmark">
              <text x="1200" y="480" textAnchor="middle">Welcome</text>
            </svg>
          </div>
        </div>
      </div>
    </div>
  )
}
