// The big green "hanging aisle sign" used as the title of each page.
export default function AisleSign({ number, title, subtitle }) {
  return (
    <div className="aisle-sign">
      <span className="aisle-sign__number" aria-hidden="true">
        {number}
      </span>
      <div>
        <h1 className="aisle-sign__title">{title}</h1>
        {subtitle && <p className="aisle-sign__subtitle">{subtitle}</p>}
      </div>
    </div>
  );
}
