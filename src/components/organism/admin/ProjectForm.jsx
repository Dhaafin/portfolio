"use client";

import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import Input from "@/components/atoms/Input";
import Textarea from "@/components/atoms/Textarea";
import Checkbox from "@/components/atoms/Checkbox";
import Button from "@/components/atoms/Button";
import Spinner from "@/components/atoms/Spinner";
import AdminSection from "@/components/organism/admin/shared/AdminSection";
import AdminNotice from "@/components/organism/admin/shared/AdminNotice";
import MarkdownEditor from "@/components/organism/write/MarkdownEditor";
import {
  createProject,
  updateProject,
  uploadImageAction,
} from "@/app/admin/(dashboard)/projects/actions";
import ImageUploader from "./ImageUploader";

const optionalUrl = z
  .string()
  .url("Must be a valid URL")
  .optional()
  .or(z.literal(""))
  .nullable();

const projectSchema = z.object({
  title: z.string().min(1, "Title is required"),
  github_url: z
    .string()
    .optional()
    .or(z.literal(""))
    .nullable()
    .refine((val) => {
      if (!val) return true;
      const urls = val
        .split(",")
        .map((u) => u.trim())
        .filter(Boolean);
      return urls.every((url) => {
        try {
          new URL(url);
          return true;
        } catch {
          return false;
        }
      });
    }, "Must be valid URL(s) separated by commas"),
  demo_url: optionalUrl,
  role: z.string().min(1, "Role is required"),
  year: z.string().min(1, "Year is required"),
  description: z
    .string()
    .min(10, "Description must be at least 10 characters"),
  details: z.string().optional().or(z.literal("")).nullable(),
  technologies: z.string().optional().or(z.literal("")).nullable(),
  project_type: z.string().optional().or(z.literal("")).nullable(),
  image_url: optionalUrl,
  order: z.number().int().default(0),
  video_url: optionalUrl,
  is_published: z.boolean().default(false),
  is_featured: z.boolean().default(false),
});

export default function ProjectForm({ initialData, id }) {
  const [isPending, setIsPending] = useState(false);
  const [error, setError] = useState(null);

  const {
    register,
    control,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(projectSchema),
    defaultValues: initialData
      ? {
          ...initialData,
          title: initialData.title || "",
          github_url: initialData.github_url || "",
          demo_url: initialData.demo_url || "",
          role: initialData.role || "",
          year: initialData.year || "",
          description: initialData.description || "",
          technologies: Array.isArray(initialData.technologies)
            ? initialData.technologies.join(", ")
            : initialData.technologies || "",
          details: initialData.details || "",
          project_type: initialData.project_type || "",
          image_url: initialData.image_url || "",
          video_url: initialData.video_url || "",
          order: initialData.order ?? 0,
          is_published: Boolean(initialData.is_published),
          is_featured: Boolean(initialData.is_featured),
        }
      : {
          title: "",
          github_url: "",
          demo_url: "",
          role: "",
          year: new Date().getFullYear().toString(),
          description: "",
          details: "",
          technologies: "",
          project_type: "",
          image_url: "",
          video_url: "",
          order: 0,
          is_published: false,
          is_featured: false,
        },
  });

  const detailsValue = useWatch({ control, name: "details" });

  const onSubmit = async (data) => {
    setIsPending(true);
    setError(null);

    const formData = new FormData();
    Object.entries(data).forEach(([key, value]) => {
      formData.append(key, value ?? "");
    });

    try {
      const result = id
        ? await updateProject(id, formData)
        : await createProject(formData);

      if (result?.error) {
        setError(result.error);
        setIsPending(false);
      }
    } catch (err) {
      if (err?.digest?.startsWith?.("NEXT_REDIRECT")) {
        throw err;
      }
      setError("An unexpected error occurred.");
      setIsPending(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col gap-section max-w-3xl"
    >
      {error && <AdminNotice tone="error">{error}</AdminNotice>}

      <AdminSection id="project-basics" title="Basics">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-lg">
          <Input
            id="title"
            label="Title"
            placeholder="Project title"
            error={errors.title?.message}
            {...register("title")}
          />
          <Input
            id="role"
            label="Role"
            placeholder="Frontend developer"
            error={errors.role?.message}
            {...register("role")}
          />
          <Input
            id="year"
            label="Year"
            placeholder="2026"
            error={errors.year?.message}
            {...register("year")}
          />
          <Input
            id="project_type"
            label="Project type"
            placeholder="Web application, design system, CLI tool"
            error={errors.project_type?.message}
            {...register("project_type")}
          />
        </div>

        <Input
          id="technologies"
          label="Technologies"
          hint="Comma-separated list, e.g. Next.js, Tailwind CSS, React, Go."
          placeholder="Next.js, Tailwind CSS, React, Go"
          error={errors.technologies?.message}
          {...register("technologies")}
        />
      </AdminSection>

      <AdminSection
        id="project-narrative"
        title="Narrative"
        className="pt-lg border-t border-light-outline-variant"
      >
        <Textarea
          id="description"
          label="Description"
          rows={3}
          placeholder="Describe the project briefly..."
          error={errors.description?.message}
          className="resize-none"
          {...register("description")}
        />

        <MarkdownEditor
          id="details"
          label="Write"
          hint="Live preview saved as clean Markdown — engineering context, trade-offs, and outcomes."
          placeholder="Write the story, architecture notes, and outcomes…"
          value={detailsValue || ""}
          onChange={(next) =>
            setValue("details", next, { shouldDirty: true })
          }
          onUploadImage={uploadImageAction}
          error={errors.details?.message}
          headerAction={
            id ? (
              <Button
                href={`/admin/projects/write/${id}`}
                variant="link-muted"
                tone="light"
                className="font-label text-body-sm"
              >
                Open Write studio →
              </Button>
            ) : null
          }
        />
      </AdminSection>

      <AdminSection
        id="project-media"
        title="Links and media"
        className="pt-lg border-t border-light-outline-variant"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-lg">
          <Input
            id="github_url"
            label="GitHub URL(s)"
            hint="Comma-separated for multiple repositories."
            placeholder="https://github.com/fe, https://github.com/be"
            error={errors.github_url?.message}
            {...register("github_url")}
          />
          <Input
            id="demo_url"
            label="Demo URL"
            hint="Optional live deployment link."
            placeholder="https://demo.example.com"
            error={errors.demo_url?.message}
            {...register("demo_url")}
          />
        </div>

        <Input
          id="video_url"
          label="Video demo URL"
          hint="Optional YouTube, Loom, or MP4 link."
          placeholder="https://youtube.com/watch?v=... or https://loom.com/share/..."
          error={errors.video_url?.message}
          {...register("video_url")}
        />

        <ImageUploader
          currentUrl={initialData?.image_url}
          onUpload={(url) =>
            setValue("image_url", url, { shouldValidate: true })
          }
          error={errors.image_url?.message}
        />
      </AdminSection>

      <AdminSection
        id="project-publishing"
        title="Publishing"
        className="pt-lg border-t border-light-outline-variant"
      >
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-lg">
          <div className="flex flex-col gap-md">
            <Checkbox
              id="is_published"
              label="Published"
              description="Visible on the public projects index."
              {...register("is_published")}
            />
            <Checkbox
              id="is_featured"
              label="Featured"
              description="Prioritized in the landing page preview."
              {...register("is_featured")}
            />
          </div>

          <Input
            id="order"
            type="number"
            label="Order"
            error={errors.order?.message}
            wrapperClassName="w-28 shrink-0"
            {...register("order", { valueAsNumber: true })}
          />
        </div>
      </AdminSection>

      <div className="pt-lg border-t border-light-outline-variant flex flex-wrap items-center gap-sm">
        <Button
          type="submit"
          variant="solid"
          tone="light"
          disabled={isPending}
          className="gap-sm"
        >
          {isPending ? (
            <>
              <Spinner size="xs" tone="dark" />
              <span>Saving...</span>
            </>
          ) : id ? (
            "Update project"
          ) : (
            "Create project"
          )}
        </Button>

        <Button href="/admin/projects" variant="outline" tone="light">
          Cancel
        </Button>
      </div>
    </form>
  );
}
