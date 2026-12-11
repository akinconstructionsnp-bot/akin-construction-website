interface PageIntroProps {
  kicker: string;
  title: string;
  description: string;
}

export default function PageIntro({
  kicker,
  title,
  description,
}: PageIntroProps) {
  return (
    <header className="section page-intro">
      <div className="container">
        <div className="section-kicker">{kicker}</div>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
    </header>
  );
}
