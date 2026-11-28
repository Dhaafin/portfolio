export function formatEditorialDescription(description) {
  if (!description) return "";
  return description
    .replace(/\r\n/g, "\n")
    .split("\n")
    .map((line) => line.replace(/^\s*[-•]\s*/, "").trim())
    .filter(Boolean)
    .join(" · ")
    .replace(/\s+/g, " ")
    .trim();
}

export function deriveExperienceTimeline(experiences = []) {
  if (!experiences.length) return "";

  const years = experiences
    .flatMap((exp) => {
      const source = `${exp.period || ""} ${exp.year || ""}`;
      return (source.match(/\b(19|20)\d{2}\b/g) || []).map(Number);
    })
    .filter((y) => !Number.isNaN(y));

  if (!years.length) return "";

  const minYear = Math.min(...years);
  const hasPresent = experiences.some((exp) =>
    /present/i.test(`${exp.period || ""} ${exp.year || ""}`)
  );
  const maxLabel = hasPresent ? "Present" : String(Math.max(...years));

  return minYear === Number(maxLabel) ? String(minYear) : `${minYear} – ${maxLabel}`;
}
