export default function AdminCanvas({ children }) {
  return (
    <main
      data-lenis-prevent
      className="flex-1 min-h-0 md:h-screen overflow-y-auto bg-light-surface text-light-on-surface px-md py-xl sm:px-xl md:px-section md:py-section"
    >
      <div className="w-full max-w-reading-max mx-auto">{children}</div>
    </main>
  );
}
