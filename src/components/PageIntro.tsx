type PageIntroProps = {
  eyebrow: string;
  title: string;
  description: string;
  aside?: string;
};

export function PageIntro({ eyebrow, title, description, aside }: PageIntroProps) {
  return (
    <section className="page-intro">
      <div className="container page-intro__grid">
        <div>
          <p className="eyebrow">{eyebrow}</p>
          <h1>{title}</h1>
        </div>
        <div className="page-intro__body">
          <p>{description}</p>
          {aside && <span>{aside}</span>}
        </div>
      </div>
    </section>
  );
}
