import Text from "@/components/atoms/Text";

export default function HeroStatement({ headline, subtitle }) {
  return (
    <div className="flex flex-col gap-md max-w-prose">
      <Text as="h1" variant="display" tone="dark">
        {headline}
      </Text>
      <Text as="p" variant="body-md" tone="dark-muted">
        {subtitle}
      </Text>
    </div>
  );
}
