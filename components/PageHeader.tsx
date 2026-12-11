export function PageHeader({
  kicker,
  heading,
  lede,
}: {
  kicker: string;
  heading: string;
  lede: string;
}) {
  return (
    <header className="page-hero wrap">
      <p className="kicker">{kicker}</p>
      <h1>{heading}</h1>
      <p className="lede">{lede}</p>
    </header>
  );
}
