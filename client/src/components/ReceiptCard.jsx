// A paper-receipt look for the Log in and Register pages.
export default function ReceiptCard({ title, subtitle, children, footer }) {
  const today = new Date().toLocaleDateString("en-GB");

  return (
    <div className="receipt-wrap">
      <section className="receipt">
        <header className="receipt__header">
          <p className="receipt__store">ShelfTag Market</p>
          <p className="receipt__meta">{today} · Till 01</p>
          <h1 className="receipt__title">{title}</h1>
          {subtitle && <p className="receipt__subtitle">{subtitle}</p>}
        </header>

        {children}

        {footer && <footer className="receipt__footer">{footer}</footer>}
        <div className="receipt__barcode" aria-hidden="true" />
      </section>
    </div>
  );
}
