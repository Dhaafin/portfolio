export default function HeroEditorialStatement({ headline, subtitle }) {
  return (
    <div className="flex flex-col gap-md max-w-prose">
      <h1 className="font-display text-display-lg-mobile md:text-display-lg text-dark-on-surface text-balance">
        {headline}
      </h1>
      <p className="font-body text-body-md text-dark-muted text-pretty">
        {subtitle}
      </p>
    </div>
  );
}
