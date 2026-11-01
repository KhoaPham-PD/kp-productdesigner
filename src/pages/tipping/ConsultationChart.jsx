import { useLayoutEffect, useRef } from 'react';
import './consultation-chart.css';

const series = [
  { key: 'successful', label: 'Successful consultations' },
  { key: 'satisfied', label: 'Consultations rated satisfactory' },
];

export default function ConsultationChart({ title, data, series: chartSeries = series, className = '' }) {
  const ref = useRef(null);
  useLayoutEffect(() => {
    const chart = ref.current;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    if (reduced.matches || !('IntersectionObserver' in window)) return;
    chart.dataset.animated = '';
    const observer = new IntersectionObserver(entries => {
      if (!entries.some(entry => entry.isIntersecting)) return;
      chart.dataset.revealed = '';
      observer.disconnect();
    }, { root: chart.closest('.project-page-wrapper'), threshold: 0.2 });
    observer.observe(chart);
    const preference = () => {
      if (reduced.matches) {
        chart.dataset.revealed = '';
        observer.disconnect();
      }
    };
    reduced.addEventListener('change', preference);
    return () => {
      observer.disconnect();
      reduced.removeEventListener('change', preference);
      delete chart.dataset.animated;
      delete chart.dataset.revealed;
    };
  }, []);

  const description = data.map(row => `${row.month}: ${chartSeries.map(({ key, label }) => `${row[key]} ${label}`).join(', ')}`).join('; ');
  return <div ref={ref} className={`consultation-chart${className ? ` ${className}` : ''}`} role="img" aria-label={`${title}. ${description}. Vertical axis: 0 to 300 orders.`}>
    <div className="consultation-chart-unit" aria-hidden="true">Orders</div>
    <div className="consultation-chart-plot" aria-hidden="true">
      <div className="consultation-chart-grid">
        {[300, 250, 200, 150, 100, 50, 0].map(value => <div className="consultation-chart-tick" key={value} style={{ top: `${(1 - value / 300) * 100}%` }}><span>{value}</span></div>)}
      </div>
      <div className="consultation-chart-groups">
        {data.map((row, index) => <div className="consultation-chart-group" key={row.month}>
          <div className="consultation-chart-bars">
            {chartSeries.map(({ key, label }, seriesIndex) => <div className="consultation-chart-column" key={key} style={{ height: `${row[key] / 3}%`, '--bar-delay': `${index * 100 + seriesIndex * 70}ms` }} title={`${row.month} — ${label}: ${row[key]}`}>
              <div className={`consultation-chart-bar consultation-chart-bar--${key}`} />
              <span className="consultation-chart-value">{row[key]}</span>
            </div>)}
          </div>
          <span className="consultation-chart-month">{row.month}</span>
        </div>)}
      </div>
    </div>
  </div>;
}
