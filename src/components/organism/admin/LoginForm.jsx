"use client";

import { useState } from "react";
import { login } from "@/app/admin/login/actions";
import Text from "@/components/atoms/Text";
import Input from "@/components/atoms/Input";
import Button from "@/components/atoms/Button";
import Spinner from "@/components/atoms/Spinner";

export default function LoginForm() {
  const [isPending, setIsPending] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setIsPending(true);
    setError(null);

    const formData = new FormData(event.currentTarget);
    const result = await login(formData);

    if (result?.error) {
      setError(result.error);
      setIsPending(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-lg">
      {error && (
        <div
          role="alert"
          className="border-l-2 border-[#8B2626] bg-light-surface-container-low px-md py-sm"
        >
          <Text as="p" variant="body-sm" className="text-[#8B2626]">
            {error}
          </Text>
        </div>
      )}

      <Input
        id="email"
        name="email"
        type="text"
        label="Username"
        autoComplete="username"
        autoFocus
        required
      />

      <Input
        id="password"
        name="password"
        type={showPassword ? "text" : "password"}
        label="Password"
        autoComplete="current-password"
        required
        trailing={
          <Button
            variant="tertiary"
            tone="light"
            onClick={() => setShowPassword((prev) => !prev)}
          >
            {showPassword ? "Hide" : "Show"}
          </Button>
        }
      />

      <Button
        type="submit"
        variant="solid"
        tone="light"
        disabled={isPending}
        className="w-full gap-sm mt-xs"
      >
        {isPending ? (
          <>
            <Spinner size="xs" tone="dark" />
            <span>Signing in...</span>
          </>
        ) : (
          "Sign in"
        )}
      </Button>
    </form>
  );
}
