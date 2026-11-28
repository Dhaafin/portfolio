"use client";

import { useState } from "react";
import {
  createDocument,
  updateDocument,
} from "@/app/admin/(dashboard)/documents/actions";
import Input from "@/components/atoms/Input";
import Select from "@/components/atoms/Select";
import Textarea from "@/components/atoms/Textarea";
import Button from "@/components/atoms/Button";
import Spinner from "@/components/atoms/Spinner";
import AdminSection from "@/components/organism/admin/shared/AdminSection";
import AdminNotice from "@/components/organism/admin/shared/AdminNotice";

export default function DocumentForm({ document = null }) {
  const [error, setError] = useState(null);
  const [isPending, setIsPending] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setIsPending(true);
    setError(null);

    const formData = new FormData(event.currentTarget);

    try {
      const result = document
        ? await updateDocument(document.id, formData)
        : await createDocument(formData);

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
      onSubmit={handleSubmit}
      className="flex flex-col gap-section max-w-3xl"
    >
      {error && <AdminNotice tone="error">{error}</AdminNotice>}

      <AdminSection id="document-metadata" title="Metadata">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-lg">
          <Input
            id="title"
            name="title"
            label="Title"
            defaultValue={document?.title}
            placeholder="e.g. Curriculum vitae or biography"
            required
          />

          <Select
            id="category"
            name="category"
            label="Category"
            defaultValue={document?.category || "general"}
          >
            <option value="general">General context</option>
            <option value="resume">Resume / CV details</option>
            <option value="projects">Projects narrative</option>
            <option value="about">About / Bio</option>
          </Select>
        </div>
      </AdminSection>

      <AdminSection
        id="document-content"
        title="Content"
        className="pt-lg border-t border-light-outline-variant"
      >
        <Textarea
          id="content"
          name="content"
          label="Document text"
          hint="Markdown or plain text used as RAG knowledgebase context by the portfolio chatbot."
          rows={15}
          defaultValue={document?.content}
          placeholder="Enter detailed context for the portfolio assistant..."
          className="resize-y"
          required
        />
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
          ) : document ? (
            "Update document"
          ) : (
            "Create document"
          )}
        </Button>

        <Button href="/admin/documents" variant="outline" tone="light">
          Cancel
        </Button>
      </div>
    </form>
  );
}
