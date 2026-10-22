import "./footer.css";

const contactLinks = [
  {
    label: "Linkedin",
    href: "https://www.linkedin.com/in/khoa-pham-933732252/",
    external: true,
  },
  { label: "076 415 7008", href: "tel:0764157008" },
  { label: "khoapham241@gmail.com", href: "mailto:khoapham241@gmail.com" },
];

export default function Footer() {
  return (
    <footer className="project-footer">
      <div className="project-footer__container">
        <h2 className="project-footer__title">Let's Connect</h2>
        <nav className="project-footer__links" aria-label="Contact links">
          {contactLinks.map(({ label, href, external }) => (
            <a
              key={href}
              className="project-footer__link"
              href={href}
              target={external ? "_blank" : undefined}
              rel={external ? "noopener noreferrer" : undefined}
            >
              {label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
