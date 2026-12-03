import { useId } from 'react'
import { welcomeOutline } from '../data/welcomeOutline'

export default function PageLoader() {
  const waterClipId = useId()
  return (
    <div data-load-wrap="" className="loader">
      <div data-load-bg="" className="loader__bg">
        <div data-load-progress="" className="loader__bg-bar"></div>
      </div>
      <div data-load-container="" className="loader__container">
        <div className="loader__logo-wrap">
          <div data-load-logo="" className="loader__logo-item loader__water-logo">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 2400 650" role="img" aria-label="Welcome" className="khoa-wordmark">
              <defs>
                <clipPath id={waterClipId} clipPathUnits="userSpaceOnUse">
                  <path data-load-water="" d="M0 530 H2400 V650 H0 Z" />
                </clipPath>
              </defs>
              <path className="loader__welcome-shape loader__water-fill" d={welcomeOutline} clipPath={`url(#${waterClipId})`} aria-hidden="true" />
              <path className="loader__welcome-shape" d={welcomeOutline} aria-hidden="true" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  )
}
