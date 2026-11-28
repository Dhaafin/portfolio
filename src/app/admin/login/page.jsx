import LoginForm from "@/components/organism/admin/LoginForm";
import Text from "@/components/atoms/Text";

export const metadata = {
  title: "Sign in — Dhaafin",
  description: "Admin sign-in for Dhaafin's portfolio desk.",
};

export default function LoginPage() {
  return (
    <div className="flex-1 bg-light-surface text-light-on-surface flex items-center justify-center px-md md:px-xl py-section">
      <div className="w-full max-w-[400px] flex flex-col gap-xl">
        <div className="border-b border-light-outline-variant pb-lg flex flex-col gap-xs">
          <Text as="h1" variant="headline-md" tone="light">
            Sign in
          </Text>
          <Text as="p" variant="body-sm" tone="light-muted">
            Portfolio desk — sign in to manage works, experience, and settings.
          </Text>
        </div>

        <LoginForm />
      </div>
    </div>
  );
}
