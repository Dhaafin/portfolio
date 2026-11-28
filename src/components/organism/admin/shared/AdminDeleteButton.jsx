"use client";

import { useState } from "react";
import Button from "@/components/atoms/Button";
import Spinner from "@/components/atoms/Spinner";

export default function AdminDeleteButton({
  onDelete,
  label = "Delete",
  confirmLabel = "Confirm delete",
  itemLabel,
}) {
  const [isConfirming, setIsConfirming] = useState(false);
  const [isPending, setIsPending] = useState(false);

  const handleConfirm = async () => {
    setIsPending(true);
    try {
      const result = await onDelete();
      if (result?.error) {
        console.error("Delete failed:", result.error);
        setIsPending(false);
        setIsConfirming(false);
      }
    } catch (error) {
      console.error("Failed to delete item:", error);
      setIsPending(false);
      setIsConfirming(false);
    }
  };

  if (isConfirming) {
    return (
      <div className="flex items-center gap-xs">
        <Button
          variant="solid"
          tone="danger"
          size="sm"
          onClick={handleConfirm}
          disabled={isPending}
          aria-label={itemLabel ? `Confirm deleting ${itemLabel}` : confirmLabel}
          className="gap-xs"
        >
          {isPending ? (
            <>
              <Spinner size="xs" tone="dark" />
              <span>Deleting...</span>
            </>
          ) : (
            confirmLabel
          )}
        </Button>

        <Button
          variant="outline"
          tone="light"
          size="sm"
          onClick={() => setIsConfirming(false)}
          disabled={isPending}
        >
          Cancel
        </Button>
      </div>
    );
  }

  return (
    <Button
      variant="outline"
      tone="danger"
      size="sm"
      onClick={() => setIsConfirming(true)}
      aria-label={itemLabel ? `Delete ${itemLabel}` : label}
    >
      {label}
    </Button>
  );
}
