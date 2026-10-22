import ContentList from './ContentList';

export default function ContentCard({ title, paragraphs, items, children }) {
  return (
    <article className="content-card" data-reveal="up">
      <div className="card-heading">
        <h4>{title}</h4>
      </div>
      {paragraphs?.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
      <ContentList items={items} />
      {children}
    </article>
  );
}
