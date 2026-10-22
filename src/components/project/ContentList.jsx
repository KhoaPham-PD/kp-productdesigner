export default function ContentList({ items }) {
  if (!items?.length) return null;

  return (
    <ul className="content-list">
      {items.map((item, index) => <li className="list-content" key={index}>{item}</li>)}
    </ul>
  );
}
