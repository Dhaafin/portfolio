export default function EditorialReadingBand({ children }) {
  return (
    <div className="bg-light-surface text-light-on-surface px-md md:px-xl">
      <div className="w-full max-w-reading-max mx-auto">
        <div className="pt-xl pb-section md:pt-section md:pb-section flex flex-col gap-xl md:gap-section">
          {children}
        </div>
      </div>
    </div>
  );
}
