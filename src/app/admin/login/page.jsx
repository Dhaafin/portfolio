"use client";

import { useState } from "react";
import Link from "next/link";
import { login } from "./actions";
import Spinner from "@/components/atoms/Spinner";

export default function LoginPage() {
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
    <div className="min-h-screen bg-[#07090E] text-foreground flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-[360px] flex flex-col gap-6">
        <header>
          <h1 className="text-xl font-medium tracking-tight text-white">
            Sign in
          </h1>
          <p className="text-xs text-muted mt-1">
            Portfolio admin
          </p>
        </header>

        <form
          onSubmit={handleSubmit}
          className="rounded-xl border border-white/10 bg-white/[0.02] p-6 flex flex-col gap-4"
        >
          {error && (
            <div
              role="alert"
              className="px-3.5 py-2.5 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-xs"
            >
              {error}
            </div>
          )}

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="email"
              className="text-xs text-white/70 font-normal"
            >
              Username
            </label>
            <input
              id="email"
              name="email"
              type="text"
              autoComplete="username"
              autoFocus
              required
              className="w-full h-10 bg-white/[0.03] border border-white/10 rounded-lg px-3.5 text-sm text-white placeholder:text-white/25 focus:outline-none focus:border-white/30 transition-colors"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="password"
              className="text-xs text-white/70 font-normal"
            >
              Password
            </label>
            <div className="relative">
              <input
                id="password"
                name="password"
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                required
                className="w-full h-10 bg-white/[0.03] border border-white/10 rounded-lg pl-3.5 pr-14 text-sm text-white placeholder:text-white/25 focus:outline-none focus:border-white/30 transition-colors"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                className="absolute inset-y-0 right-0 px-3 text-xs text-muted hover:text-white transition-colors cursor-pointer"
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={isPending}
            className="mt-2 w-full h-10 rounded-lg bg-white text-black text-xs font-medium hover:bg-neutral-200 disabled:opacity-50 transition-colors flex items-center justify-center gap-2 cursor-pointer"
          >
            {isPending ? (
              <>
                <Spinner size="xs" color="black" />
                <span>Signing in...</span>
              </>
            ) : (
              "Sign in"
            )}
          </button>
        </form>

        <div>
          <Link
            href="/"
            className="text-xs text-muted/70 hover:text-white transition-colors"
          >
            ← Back to site
          </Link>
        </div>
      </div>
    </div>
  );
}
