"use client";

import { useState, useRef } from "react";
import { uploadImageAction } from "@/app/admin/(dashboard)/projects/actions.js";
import Text from "@/components/atoms/Text";
import Button from "@/components/atoms/Button";
import Spinner from "@/components/atoms/Spinner";

export default function ImageUploader({ currentUrl, onUpload, error }) {
  const [uploading, setUploading] = useState(false);
  const [preview, setPreview] = useState(currentUrl || "");
  const [uploadError, setUploadError] = useState(null);
  const fileInputRef = useRef(null);

  const handleUpload = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    try {
      setUploading(true);
      setUploadError(null);

      const formData = new FormData();
      formData.append("file", file);

      const publicUrl = await uploadImageAction(formData);

      setPreview(publicUrl);
      onUpload(publicUrl);
    } catch (err) {
      setUploadError("Failed to upload image. Please try again.");
      console.error(err);
    } finally {
      setUploading(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    }
  };

  const handleRemove = () => {
    setPreview("");
    setUploadError(null);
    onUpload("");
  };

  const displayError = uploadError || error;

  return (
    <div className="flex flex-col gap-sm">
      <div className="flex items-baseline justify-between gap-sm">
        <Text as="label" variant="body-sm" tone="light-muted">
          Project thumbnail
        </Text>

        {preview && !uploading && (
          <div className="flex items-baseline gap-md">
            <Button
              variant="link-muted"
              tone="light"
              onClick={() => fileInputRef.current?.click()}
              className="font-label text-body-sm"
            >
              Replace
            </Button>
            <Button
              variant="tertiary"
              tone="danger"
              size="sm"
              onClick={handleRemove}
            >
              Remove
            </Button>
          </div>
        )}
      </div>

      <button
        type="button"
        onClick={() => fileInputRef.current?.click()}
        disabled={uploading}
        className={[
          "relative w-full aspect-[16/9] border bg-light-surface-container-low overflow-hidden cursor-pointer group transition-colors duration-150 ease-link-hover flex flex-col items-center justify-center rounded-none focus-visible:outline focus-visible:outline-1 focus-visible:outline-light-on-surface disabled:cursor-wait",
          displayError
            ? "border-[#8B2626]"
            : "border-light-outline-variant hover:border-light-outline",
        ].join(" ")}
      >
        {preview ? (
          <>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={preview}
              alt="Project thumbnail preview"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-dark-surface/60 opacity-0 group-hover:opacity-100 transition-opacity duration-150 flex items-center justify-center">
              <Text as="span" variant="label" tone="dark">
                Replace image
              </Text>
            </div>
          </>
        ) : (
          <div className="flex flex-col items-center gap-xs px-md text-center">
            <Text
              as="span"
              variant="label"
              tone="light"
              className="group-hover:underline decoration-light-outline underline-offset-4"
            >
              {uploading ? "Uploading..." : "+ Upload cover image"}
            </Text>
            <Text as="span" variant="body-sm" tone="light-muted">
              16:9 recommended · PNG, JPG, or WebP
            </Text>
          </div>
        )}

        {uploading && (
          <div className="absolute inset-0 bg-light-surface/85 flex items-center justify-center gap-sm">
            <Spinner size="sm" tone="light" />
            <Text as="span" variant="body-sm" tone="light">
              Uploading...
            </Text>
          </div>
        )}
      </button>

      <input
        type="file"
        ref={fileInputRef}
        onChange={handleUpload}
        accept="image/*"
        className="hidden"
      />

      {displayError && (
        <Text as="p" variant="body-sm" className="text-[#8B2626]">
          {displayError}
        </Text>
      )}
    </div>
  );
}
