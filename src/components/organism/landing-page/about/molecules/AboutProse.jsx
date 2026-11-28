export default function AboutProse({ lead, secondary }) {
  return (
    <div className="flex flex-col gap-md max-w-prose md:col-start-2 md:row-start-2">
      <p className="font-body text-body-lg text-light-on-surface text-pretty">
        {lead}
      </p>
      {secondary && (
        <p className="font-body text-body-md text-light-muted text-pretty">
          {secondary}
        </p>
      )}
    </div>
  );
}
