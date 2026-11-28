"use client";

import { Reorder, useDragControls } from "framer-motion";
import { useState, useTransition } from "react";
import Link from "next/link";
import Text from "@/components/atoms/Text";
import Button from "@/components/atoms/Button";
import Spinner from "@/components/atoms/Spinner";
import AdminDragHandle from "@/components/organism/admin/shared/AdminDragHandle";
import AdminNotice from "@/components/organism/admin/shared/AdminNotice";
import DeleteExperienceButton from "@/components/organism/admin/DeleteExperienceButton";
import { reorderExperiences } from "@/app/admin/(dashboard)/experience/actions";

function SortableExperienceItem({ exp }) {
  const controls = useDragControls();
  const metaParts = [exp.role, exp.period || exp.year, exp.era].filter(Boolean);

  return (
    <Reorder.Item
      as="li"
      value={exp}
      dragListener={false}
      dragControls={controls}
      whileDrag={{
        backgroundColor: "#F3F1EC",
        outline: "1px solid #C9C6BE",
        zIndex: 20,
      }}
      className="group border-b border-light-outline-variant bg-light-surface hover:bg-light-surface-container-low transition-colors duration-150 ease-link-hover py-md px-sm md:px-md flex flex-col md:flex-row md:items-center justify-between gap-md"
    >
      <div className="flex items-center gap-md min-w-0">
        <AdminDragHandle
          controls={controls}
          label={`Reorder ${exp.company}`}
        />

        <div className="flex flex-col gap-0.5 min-w-0">
          <Link
            href={`/admin/experience/edit/${exp.id}`}
            className="self-start max-w-full truncate focus-visible:outline focus-visible:outline-1 focus-visible:outline-light-on-surface rounded-xs"
          >
            <Text
              as="span"
              variant="headline-sm"
              tone="light"
              className="group-hover:underline decoration-light-outline underline-offset-4"
            >
              {exp.company}
            </Text>
          </Link>

          {metaParts.length > 0 && (
            <Text as="p" variant="body-sm" tone="light-muted" tabular>
              {metaParts.join(" · ")}
            </Text>
          )}
        </div>
      </div>

      <div className="flex items-center gap-xs shrink-0 pl-8 md:pl-0">
        <Button
          href={`/admin/experience/edit/${exp.id}`}
          variant="outline"
          tone="light"
          size="sm"
        >
          Edit
        </Button>
        <DeleteExperienceButton id={exp.id} company={exp.company} />
      </div>
    </Reorder.Item>
  );
}

export default function SortableExperienceList({ initialItems }) {
  const [items, setItems] = useState(initialItems);
  const [isDirty, setIsDirty] = useState(false);
  const [saveError, setSaveError] = useState(null);
  const [isPending, startTransition] = useTransition();

  function handleReorder(newItems) {
    setItems(newItems);
    setIsDirty(true);
    setSaveError(null);
  }

  function handleSave() {
    setSaveError(null);
    startTransition(async () => {
      const result = await reorderExperiences(
        items.map((item, index) => ({ id: item.id, order: index }))
      );

      if (result?.error) {
        setSaveError(result.error);
        return;
      }

      setIsDirty(false);
    });
  }

  return (
    <div className="flex flex-col gap-md">
      {saveError && <AdminNotice tone="error">{saveError}</AdminNotice>}

      {isDirty && (
        <AdminNotice
          tone="neutral"
          action={
            <Button
              variant="solid"
              tone="light"
              size="sm"
              onClick={handleSave}
              disabled={isPending}
              className="gap-xs"
            >
              {isPending ? (
                <>
                  <Spinner size="xs" tone="dark" />
                  <span>Saving...</span>
                </>
              ) : (
                "Save order"
              )}
            </Button>
          }
        >
          Order changed — save to apply new ordering.
        </AdminNotice>
      )}

      <Reorder.Group
        as="ul"
        axis="y"
        values={items}
        onReorder={handleReorder}
        className="flex flex-col border-t border-light-outline-variant"
      >
        {items.map((exp) => (
          <SortableExperienceItem key={exp.id} exp={exp} />
        ))}
      </Reorder.Group>
    </div>
  );
}
