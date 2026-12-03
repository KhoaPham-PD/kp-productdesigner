import { renderToString } from 'react-dom/server'
import App from './App.jsx'

// Build-time rendering only; deployment remains static with no Node server.
export function renderPortfolio(pathname = '/') {
  return renderToString(<App pathname={pathname} />)
}
