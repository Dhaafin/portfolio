"use client";

import { useState } from "react";
import Text from "@/components/atoms/Text";
import Input from "@/components/atoms/Input";
import Textarea from "@/components/atoms/Textarea";
import Button from "@/components/atoms/Button";
import Spinner from "@/components/atoms/Spinner";
import AdminSection from "@/components/organism/admin/shared/AdminSection";
import AdminNotice from "@/components/organism/admin/shared/AdminNotice";
import { createExperience, updateExperience } from "../actions";

const PRESET_COLORS = [
  { name: "Vibrant Blue", value: "hsl(217, 91%, 60%)" },
  { name: "Deep Indigo", value: "hsl(250, 80%, 65%)" },
  { name: "Cosmic Purple", value: "hsl(280, 70%, 60%)" },
  { name: "Neon Cyan", value: "hsl(190, 90%, 55%)" },
  { name: "Emerald Glow", value: "hsl(160, 80%, 45%)" },
  { name: "Ruby Pulse", value: "hsl(350, 80%, 55%)" },
  { name: "Sunset Orange", value: "hsl(20, 90%, 60%)" },
  { name: "Royal Gold", value: "hsl(45, 90%, 50%)" },
  { name: "Silver Mist", value: "hsl(210, 20%, 80%)" },
  { name: "Rose Quartz", value: "hsl(330, 70%, 75%)" },
  { name: "Electric Lime", value: "hsl(80, 90%, 50%)" },
  { name: "Deep Ocean", value: "hsl(220, 50%, 30%)" },
  { name: "Midnight Berry", value: "hsl(300, 40%, 40%)" },
  { name: "Forest Shade", value: "hsl(140, 30%, 30%)" },
  { name: "Desert Sand", value: "hsl(35, 40%, 70%)" },
  { name: "Lavender Breeze", value: "hsl(260, 50%, 80%)" },
  { name: "Mint Fresh", value: "hsl(150, 40%, 85%)" },
  { name: "Amber Warmth", value: "hsl(40, 80%, 60%)" },
  { name: "Sky Clarity", value: "hsl(200, 80%, 75%)" },
  { name: "Obsidian Edge", value: "hsl(222, 10%, 20%)" },
];

export default function ExperienceForm({ initialData }) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [selectedColor, setSelectedColor] = useState(
    initialData?.color || PRESET_COLORS[0].value
  );

  const isEdit = Boolean(initialData);

  async function handleSubmit(event) {
    event.preventDefault();
    setLoading(true);
    setError(null);

    const formData = new FormData(event.currentTarget);

    try {
      const result = isEdit
        ? await updateExperience(initialData.id, formData)
        : await createExperience(formData);

      if (result?.error) {
        setError(result.error);
        setLoading(false);
      }
    } catch (err) {
      if (err?.digest?.startsWith?.("NEXT_REDIRECT")) {
        throw err;
      }
      setError("An unexpected error occurred.");
      setLoading(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-section max-w-3xl"
    >
      {error && <AdminNotice tone="error">{error}</AdminNotice>}

      <AdminSection id="experience-role" title="Role and timeline">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-lg">
          <Input
            id="company"
            name="company"
            label="Company"
            defaultValue={initialData?.company}
            placeholder="e.g. Astra Dynamic"
            required
          />
          <Input
            id="role"
            name="role"
            label="Role"
            defaultValue={initialData?.role}
            placeholder="e.g. Lead frontend engineer"
            required
          />
          <Input
            id="year"
            name="year"
            label="Year"
            defaultValue={initialData?.year}
            placeholder="e.g. 2024"
            required
          />
          <Input
            id="era"
            name="era"
            label="Era"
            defaultValue={initialData?.era}
            placeholder="e.g. present"
            required
          />
          <Input
            id="period"
            name="period"
            label="Period"
            defaultValue={initialData?.period}
            placeholder="e.g. 2024 – present"
            required
          />
          <Input
            id="order"
            name="order"
            type="number"
            label="Order"
            defaultValue={initialData?.order ?? 0}
            required
          />
        </div>
      </AdminSection>

      <AdminSection
        id="experience-details"
        title="Highlights and skills"
        className="pt-lg border-t border-light-outline-variant"
      >
        <Textarea
          id="points"
          name="points"
          label="Achievements"
          hint="Enter one accomplishment per line."
          defaultValue={initialData?.points?.join("\n")}
          rows={6}
          placeholder={"Built high-performance web applications...\nLed architecture and design system work..."}
          className="resize-y"
          required
        />

        <Input
          id="skills"
          name="skills"
          label="Skills"
          hint="Comma-separated list, e.g. React, Next.js, TypeScript."
          defaultValue={initialData?.skills?.join(", ")}
          placeholder="React, Next.js, TypeScript"
          required
        />
      </AdminSection>

      <AdminSection
        id="experience-accent"
        title="Era marker color"
        description="Stored on the experience record for archival timeline reference."
        className="pt-lg border-t border-light-outline-variant"
      >
        <div className="grid grid-cols-5 sm:grid-cols-10 gap-sm border border-light-outline-variant bg-light-surface-container-low p-md">
          {PRESET_COLORS.map((color) => {
            const isSelected = selectedColor === color.value;
            return (
              <button
                key={color.value}
                type="button"
                aria-label={color.name}
                aria-pressed={isSelected}
                title={color.name}
                onClick={() => setSelectedColor(color.value)}
                style={{ backgroundColor: color.value }}
                className={[
                  "w-full aspect-square rounded-none cursor-pointer transition-opacity duration-150 focus-visible:outline focus-visible:outline-1 focus-visible:outline-light-on-surface",
                  isSelected
                    ? "outline outline-2 outline-offset-2 outline-light-on-surface"
                    : "opacity-80 hover:opacity-100",
                ].join(" ")}
              />
            );
          })}
        </div>

        <input type="hidden" name="color" value={selectedColor} />

        <div className="flex items-center gap-sm">
          <span
            aria-hidden="true"
            className="w-3 h-3 border border-light-outline-variant shrink-0"
            style={{ backgroundColor: selectedColor }}
          />
          <Text as="span" variant="body-sm" tone="light-muted" tabular>
            {selectedColor}
          </Text>
        </div>
      </AdminSection>

      <div className="pt-lg border-t border-light-outline-variant flex flex-wrap items-center gap-sm">
        <Button
          type="submit"
          variant="solid"
          tone="light"
          disabled={loading}
          className="gap-sm"
        >
          {loading ? (
            <>
              <Spinner size="xs" tone="dark" />
              <span>Saving...</span>
            </>
          ) : isEdit ? (
            "Update experience"
          ) : (
            "Create experience"
          )}
        </Button>

        <Button href="/admin/experience" variant="outline" tone="light">
          Cancel
        </Button>
      </div>
    </form>
  );
}
