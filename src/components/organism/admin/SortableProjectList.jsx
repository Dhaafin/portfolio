"use client";

import { Reorder, useDragControls } from "framer-motion";
import { useState, useTransition } from "react";
import Link from "next/link";
import Text from "@/components/atoms/Text";
import Button from "@/components/atoms/Button";
import Spinner from "@/components/atoms/Spinner";
import AdminDragHandle from "@/components/organism/admin/shared/AdminDragHandle";
import AdminNotice from "@/components/organism/admin/shared/AdminNotice";
import DeleteProjectButton from "@/components/organism/admin/DeleteProjectButton";
import { reorderProjects } from "@/app/admin/(dashboard)/projects/actions";

function SortableProjectItem({ project }) {
  const controls = useDragControls();
  const roleYear = [project.role, project.year].filter(Boolean).join(" · ");

  return (
    <Reorder.Item
      as="li"
      value={project}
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
          label={`Reorder ${project.title}`}
        />

        <div className="w-14 h-10 shrink-0 rounded-none border border-light-outline-variant bg-light-surface-container-low overflow-hidden flex items-center justify-center">
          {project.image_url ? (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img
              src={project.image_url}
              alt=""
              className="w-full h-full object-cover"
            />
          ) : (
            <Text as="span" variant="body-sm" tone="light-muted">
              —
            </Text>
          )}
        </div>

        <div className="flex flex-col gap-0.5 min-w-0">
          <Link
            href={`/admin/projects/edit/${project.id}`}
            className="self-start max-w-full truncate focus-visible:outline focus-visible:outline-1 focus-visible:outline-light-on-surface rounded-xs"
          >
            <Text
              as="span"
              variant="headline-sm"
              tone="light"
              className="group-hover:underline decoration-light-outline underline-offset-4"
            >
              {project.title}
            </Text>
          </Link>

          <div className="flex flex-wrap items-baseline gap-x-sm gap-y-0.5">
            {roleYear && (
              <Text as="span" variant="body-sm" tone="light-muted" tabular>
                {roleYear}
              </Text>
            )}

            {roleYear && (
              <Text
                as="span"
                variant="body-sm"
                tone="light-muted"
                aria-hidden="true"
              >
                ·
              </Text>
            )}

            {project.is_published ? (
              <Text as="span" variant="body-sm" tone="light">
                Published
              </Text>
            ) : (
              <Text
                as="span"
                variant="body-sm"
                tone="light-muted"
                className="italic"
              >
                Draft
              </Text>
            )}

            {project.is_featured && (
              <>
                <Text
                  as="span"
                  variant="body-sm"
                  tone="light-muted"
                  aria-hidden="true"
                >
                  ·
                </Text>
                <Text as="span" variant="body-sm" tone="light">
                  Featured
                </Text>
              </>
            )}
          </div>
        </div>
      </div>

      <div className="flex items-center gap-xs shrink-0 pl-8 md:pl-0">
        <Button
          href={`/admin/projects/write/${project.id}`}
          variant="outline"
          tone="light"
          size="sm"
        >
          Write
        </Button>
        <Button
          href={`/admin/projects/edit/${project.id}`}
          variant="outline"
          tone="light"
          size="sm"
        >
          Edit
        </Button>
        <DeleteProjectButton id={project.id} title={project.title} />
      </div>
    </Reorder.Item>
  );
}

export default function SortableProjectList({ initialItems }) {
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
      const result = await reorderProjects(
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
        {items.map((project) => (
          <SortableProjectItem key={project.id} project={project} />
        ))}
      </Reorder.Group>
    </div>
  );
}
