"use client";

import { useState, useTransition, useRef } from "react";
import Text from "@/components/atoms/Text";
import Button from "@/components/atoms/Button";
import Spinner from "@/components/atoms/Spinner";
import AdminNotice from "@/components/organism/admin/shared/AdminNotice";
import { uploadCV } from "@/app/admin/(dashboard)/settings/actions";

export default function CVUploader() {
  const [status, setStatus] = useState("idle"); // idle | uploading | success | error
  const [errorMsg, setErrorMsg] = useState("");
  const [uploadedUrl, setUploadedUrl] = useState(null);
  const [isPending, startTransition] = useTransition();
  const inputRef = useRef(null);

  function handleFile(event) {
    const file = event.target.files?.[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("file", file);

    setStatus("uploading");
    setErrorMsg("");

    startTransition(async () => {
      const result = await uploadCV(formData);

      if (result.error) {
        setErrorMsg(result.error);
        setStatus("error");
      } else {
        setUploadedUrl(result.url);
        setStatus("success");
      }

      if (inputRef.current) inputRef.current.value = "";
    });
  }

  const isUploading = isPending || status === "uploading";

  return (
    <div className="flex flex-col gap-md">
      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-xs">
        <Text as="p" variant="body-sm" tone="light-muted">
          PDF only · replaces the previous version immediately · max 10 MB
        </Text>

        <Button
          href="/cv"
          external
          variant="link-muted"
          tone="light"
          className="font-label text-body-sm shrink-0"
        >
          Current /cv ↗
        </Button>
      </div>

      <label
        className={[
          "relative flex flex-col items-center justify-center gap-xs px-lg py-section border border-dashed bg-light-surface-container-low rounded-none cursor-pointer transition-colors duration-150 ease-link-hover group text-center",
          status === "error"
            ? "border-[#8B2626]"
            : "border-light-outline-variant hover:border-light-outline",
          isUploading ? "pointer-events-none opacity-80" : "",
        ].join(" ")}
      >
        <input
          ref={inputRef}
          type="file"
          accept="application/pdf"
          className="sr-only"
          onChange={handleFile}
          disabled={isUploading}
        />

        {isUploading ? (
          <div className="flex items-center gap-sm">
            <Spinner size="sm" tone="light" />
            <Text as="span" variant="body-sm" tone="light">
              Uploading PDF...
            </Text>
          </div>
        ) : (
          <>
            <Text
              as="span"
              variant="label"
              tone="light"
              className="group-hover:underline decoration-light-outline underline-offset-4"
            >
              {status === "success"
                ? "Upload another PDF to replace"
                : "+ Choose PDF file to upload"}
            </Text>
            <Text as="span" variant="body-sm" tone="light-muted">
              Click to select a .pdf document from your computer
            </Text>
          </>
        )}
      </label>

      {status === "error" && !isUploading && (
        <AdminNotice tone="error">
          {errorMsg || "Upload failed. Please try again."}
        </AdminNotice>
      )}

      {status === "success" && !isUploading && (
        <AdminNotice
          tone="neutral"
          action={
            uploadedUrl ? (
              <Button
                href={uploadedUrl}
                external
                variant="link"
                tone="light"
                className="font-label text-body-sm"
              >
                Open PDF ↗
              </Button>
            ) : null
          }
        >
          Curriculum vitae uploaded and published.
        </AdminNotice>
      )}
    </div>
  );
}
