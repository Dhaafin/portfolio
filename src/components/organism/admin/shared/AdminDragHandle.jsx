"use client";

export default function AdminDragHandle({
  controls,
  label = "Drag to reorder",
}) {
  return (
    <button
      type="button"
      onPointerDown={(event) => controls.start(event)}
      aria-label={label}
      title="Drag to reorder"
      className="cursor-grab active:cursor-grabbing p-sm -ml-sm text-light-muted hover:text-light-on-surface transition-colors duration-150 ease-link-hover touch-none shrink-0 focus-visible:outline focus-visible:outline-1 focus-visible:outline-light-on-surface rounded-xs"
    >
      <svg
        width="10"
        height="16"
        viewBox="0 0 10 16"
        fill="currentColor"
        aria-hidden="true"
      >
        <circle cx="2.5" cy="2.5" r="1.25" />
        <circle cx="7.5" cy="2.5" r="1.25" />
        <circle cx="2.5" cy="8" r="1.25" />
        <circle cx="7.5" cy="8" r="1.25" />
        <circle cx="2.5" cy="13.5" r="1.25" />
        <circle cx="7.5" cy="13.5" r="1.25" />
      </svg>
    </button>
  );
}
