import "./visual-design-gallery.css";

export default function VisualDesignGallery({ groups, imageUrl, assets }) {
  return (
    <div className="cms-visual-gallery">
      {groups.map((group, groupIndex) => (
        <section className="cms-visual-group" key={group.title}
          aria-labelledby={`cms-visual-group-${groupIndex}`}>
          <div className="cms-visual-heading">
            <div>
              <h3 id={`cms-visual-group-${groupIndex}`}>{group.title}</h3>
              {group.paragraphs.filter(Boolean).map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </div>
          <div className="cms-visual-screens">
            {group.images.map((name, index) => (
              <img key={name} src={imageUrl(name)} alt={`${group.title}, screen ${index + 1}`}
                width={assets[name]?.width} height={assets[name]?.height}
                loading="lazy" decoding="async" />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
