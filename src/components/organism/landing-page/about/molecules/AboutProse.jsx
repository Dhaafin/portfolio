import Text from "@/components/atoms/Text";

export default function AboutProse({ lead, secondary }) {
  return (
    <div className="flex flex-col gap-md max-w-prose md:col-start-2 md:row-start-2">
      <Text as="p" variant="body-lg" tone="light">
        {lead}
      </Text>
      {secondary && (
        <Text as="p" variant="body-md" tone="light-muted">
          {secondary}
        </Text>
      )}
    </div>
  );
}
