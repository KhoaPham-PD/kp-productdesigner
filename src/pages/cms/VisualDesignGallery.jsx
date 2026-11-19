import "./visual-design-gallery.css";

const presentations = [
  { title: 'A simple start to every learning journey.', label: 'Getting started', tone: 'light', picks: [0, 1, 2] },
  { title: 'Your learning, beautifully organised.', label: 'Schedules & courses', tone: 'green', picks: [0, 1, 2] },
  { title: 'Find the right teacher for you.', label: 'Teacher discovery', tone: 'mint', picks: [0, 3, 4] },
  { title: 'Plans change. Stay connected.', label: 'Absence requests', tone: 'light', picks: [0, 1, 3] },
];

export default function VisualDesignGallery({ groups, imageUrl, assets }) {
  const screen = (name, alt, className) => (
    <img className={className} src={imageUrl(name)} alt={alt}
      width={assets[name]?.width} height={assets[name]?.height}
      loading="lazy" decoding="async" />
  );

  return (
    <div className="cms-visual-gallery">
      <div className="cms-mockup-cover">
        <div className="cms-mockup-cover-copy">
          <span className="cms-mockup-eyebrow">Antoree · Learning companion</span>
          <h3>A little clarity.<br />A lot of progress.</h3>
          <p>Classes, courses and teachers.<br />One place for your learning journey.</p>
        </div>
        <div className="cms-mockup-cover-devices">
          {['ui/Schedule (2).png', 'ui/Course 1.png', 'ui/Teacher Information.png'].map((name, i) =>
            screen(name, ['Weekly learning schedule', 'My courses overview', 'Teacher information'][i], `cms-cover-device cms-cover-device-${i}`)
          )}
        </div>
      </div>
      {groups.map((group, groupIndex) => {
        const presentation = presentations[groupIndex];
        return (
          <section className="cms-visual-group" key={group.title}
            aria-labelledby={`cms-visual-group-${groupIndex}`}>
            {presentation && (
              <div className={`cms-mockup-board cms-mockup-board--${presentation.tone}`}>
                <div className="cms-mockup-board-copy">
                  <span className="cms-mockup-eyebrow">0{groupIndex + 1} / {presentation.label}</span>
                  <h3 id={`cms-visual-group-${groupIndex}`}>{presentation.title}</h3>
                </div>
                <div className="cms-mockup-devices">
                  {presentation.picks.map((index, position) =>
                    <div className={`cms-mockup-device cms-mockup-device-${position}`} key={index}>
                      {screen(group.images[index], `${group.title}, screen ${index + 1}`)}
                    </div>
                  )}
                </div>
              </div>
            )}
            <div className="cms-visual-heading">
              {!presentation && <h3 id={`cms-visual-group-${groupIndex}`}>{group.title}</h3>}
              {group.paragraphs.filter(Boolean).map((paragraph, index) => <p key={index}>{paragraph}</p>)}
            </div>
            <details className="cms-screen-details">
              <summary>Explore all screens <span>{group.images.length} screens</span></summary>
              <div className="cms-visual-screens">
                {group.images.map((name, index) => <div key={name}>{screen(name, `${group.title}, screen ${index + 1}`)}</div>)}
              </div>
            </details>
          </section>
        );
      })}
    </div>
  );
}
