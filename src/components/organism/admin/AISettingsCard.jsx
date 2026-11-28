"use client";

import { useState, useTransition } from "react";
import Text from "@/components/atoms/Text";
import Input from "@/components/atoms/Input";
import Checkbox from "@/components/atoms/Checkbox";
import Button from "@/components/atoms/Button";
import Spinner from "@/components/atoms/Spinner";
import AdminNotice from "@/components/organism/admin/shared/AdminNotice";
import { updateAISettingsAction } from "@/app/admin/(dashboard)/settings/actions";
import { CHAT_CONFIG } from "@/config/chat.config.js";

const PROVIDERS = Object.values(CHAT_CONFIG.providers);
const PRESET_MODELS = CHAT_CONFIG.presetModels;

function getTemperatureDescriptor(temperature) {
  if (temperature < 0.4) return "Strict and factual";
  if (temperature < 0.8) return "Balanced (recommended)";
  return "Creative and expressive";
}

export default function AISettingsCard({
  initialSettings,
  configuredProviders = {},
}) {
  const [isEnabled, setIsEnabled] = useState(
    initialSettings?.is_enabled ?? true
  );
  const [provider, setProvider] = useState(
    initialSettings?.provider || "naraya"
  );
  const [model, setModel] = useState(
    initialSettings?.model || "agnes-2.0-flash"
  );
  const [customModel, setCustomModel] = useState(
    PRESET_MODELS.some((m) => m.id === initialSettings?.model)
      ? ""
      : initialSettings?.model || ""
  );
  const [isCustom, setIsCustom] = useState(
    Boolean(
      initialSettings?.model &&
        !PRESET_MODELS.some((m) => m.id === initialSettings?.model)
    )
  );
  const [temperature, setTemperature] = useState(
    initialSettings?.temperature ?? 0.7
  );
  const [statusMsg, setStatusMsg] = useState(null);
  const [isPending, startTransition] = useTransition();

  const activeProviderConfig =
    CHAT_CONFIG.providers[provider] || CHAT_CONFIG.providers.naraya;

  const handleProviderChange = (nextProvider) => {
    setProvider(nextProvider.id);
    setModel(nextProvider.defaultModel);
    setIsCustom(false);
    setStatusMsg(null);
  };

  const handleSave = (event) => {
    event.preventDefault();
    setStatusMsg(null);

    const activeModel = isCustom ? customModel.trim() : model;
    if (!activeModel) {
      setStatusMsg({ type: "error", text: "Model name cannot be empty." });
      return;
    }

    const formData = new FormData();
    formData.append("is_enabled", isEnabled.toString());
    formData.append("provider", provider);
    formData.append("model", activeModel);
    formData.append("temperature", temperature.toString());

    startTransition(async () => {
      const res = await updateAISettingsAction(formData);
      if (res.error) {
        setStatusMsg({ type: "error", text: res.error });
      } else {
        setStatusMsg({
          type: "success",
          text: "AI settings saved.",
        });
      }
    });
  };

  return (
    <form onSubmit={handleSave} className="flex flex-col gap-xl">
      {/* Master Availability Switch */}
      <div className="pb-lg border-b border-light-outline-variant flex items-start justify-between gap-md">
        <Checkbox
          id="ai-is-enabled"
          checked={isEnabled}
          onChange={(e) => setIsEnabled(e.target.checked)}
          label={isEnabled ? "Chatbot active" : "Chatbot paused (standby)"}
          description={
            isEnabled
              ? "Public visitors can query the AI assistant on your portfolio."
              : "Assistant returns a 503 standby notice when queried."
          }
        />
      </div>

      {/* AI Provider Switcher */}
      <div className="flex flex-col gap-sm">
        <div className="flex items-baseline justify-between gap-sm">
          <Text as="span" variant="body-sm" tone="light-muted">
            AI provider
          </Text>
          <Text as="span" variant="body-sm" tone="light-muted">
            Active: {activeProviderConfig.label}
          </Text>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 border-t border-l border-light-outline-variant">
          {PROVIDERS.map((item) => {
            const selected = provider === item.id;
            const hasKey = configuredProviders[item.id];
            const endpointHost = item.baseUrl.replace(/^https?:\/\//, "");

            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={selected}
                onClick={() => handleProviderChange(item)}
                className={[
                  "border-r border-b border-light-outline-variant p-md text-left transition-colors duration-150 ease-link-hover cursor-pointer flex flex-col gap-xs rounded-none focus-visible:outline focus-visible:outline-1 focus-visible:outline-light-on-surface",
                  selected
                    ? "bg-light-surface-container-low border-l-2 border-l-light-on-surface"
                    : "bg-light-surface hover:bg-light-surface-container-low",
                ].join(" ")}
              >
                <div className="flex items-baseline justify-between gap-sm w-full">
                  <Text as="span" variant="label" tone="light">
                    {item.label}
                  </Text>
                  {typeof hasKey === "boolean" && (
                    <Text
                      as="span"
                      variant="body-sm"
                      tone={hasKey ? "light-muted" : undefined}
                      className={hasKey ? "" : "text-[#8B2626]"}
                    >
                      {hasKey ? "Key ready" : "Key missing"}
                    </Text>
                  )}
                </div>
                <Text as="span" variant="body-sm" tone="light-muted">
                  {endpointHost}
                </Text>
              </button>
            );
          })}
        </div>
      </div>

      {/* Model Selection */}
      <div className="flex flex-col gap-sm">
        <div className="flex items-baseline justify-between gap-sm">
          <Text as="span" variant="body-sm" tone="light-muted">
            Target model
          </Text>
          <Button
            variant="link-muted"
            tone="light"
            onClick={() => {
              setIsCustom(!isCustom);
              if (!isCustom && !customModel) setCustomModel(model);
            }}
            className="font-label text-body-sm"
          >
            {isCustom ? "← Choose from presets" : "+ Custom model ID"}
          </Button>
        </div>

        {isCustom ? (
          <Input
            id="custom-model-id"
            type="text"
            value={customModel}
            onChange={(e) => setCustomModel(e.target.value)}
            placeholder="e.g. agnes-2.5-pro, meta-llama/llama-3-70b"
            hint={`Supports any model ID routed by ${activeProviderConfig.label}.`}
          />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 border-t border-l border-light-outline-variant">
            {PRESET_MODELS.map((item) => {
              const selected = model === item.id && !isCustom;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => {
                    setModel(item.id);
                    setIsCustom(false);
                  }}
                  className={[
                    "border-r border-b border-light-outline-variant p-md text-left transition-colors duration-150 ease-link-hover cursor-pointer flex flex-col gap-0.5 rounded-none focus-visible:outline focus-visible:outline-1 focus-visible:outline-light-on-surface",
                    selected
                      ? "bg-light-surface-container-low border-l-2 border-l-light-on-surface"
                      : "bg-light-surface hover:bg-light-surface-container-low",
                  ].join(" ")}
                >
                  <Text as="span" variant="label" tone="light">
                    {item.label}
                  </Text>
                  <Text as="span" variant="body-sm" tone="light-muted">
                    {item.id}
                  </Text>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Temperature Slider */}
      <div className="flex flex-col gap-sm">
        <div className="flex items-baseline justify-between gap-sm">
          <Text
            as="label"
            htmlFor="ai-temperature"
            variant="body-sm"
            tone="light-muted"
          >
            Temperature
          </Text>
          <Text as="span" variant="body-sm" tone="light" tabular>
            {temperature.toFixed(2)} · {getTemperatureDescriptor(temperature)}
          </Text>
        </div>

        <input
          id="ai-temperature"
          type="range"
          min="0"
          max="1"
          step="0.05"
          value={temperature}
          onChange={(e) => setTemperature(parseFloat(e.target.value))}
          className="w-full h-1.5 bg-light-outline-variant accent-light-primary rounded-none cursor-pointer"
        />

        <div className="flex justify-between">
          <Text as="span" variant="body-sm" tone="light-muted" tabular>
            0.0 Precise
          </Text>
          <Text as="span" variant="body-sm" tone="light-muted" tabular>
            0.7 Default
          </Text>
          <Text as="span" variant="body-sm" tone="light-muted" tabular>
            1.0 Creative
          </Text>
        </div>
      </div>

      {statusMsg && (
        <AdminNotice tone={statusMsg.type === "error" ? "error" : "neutral"}>
          {statusMsg.text}
        </AdminNotice>
      )}

      <div className="pt-lg border-t border-light-outline-variant flex items-center justify-start">
        <Button
          type="submit"
          variant="solid"
          tone="light"
          disabled={isPending}
          className="gap-sm"
        >
          {isPending ? (
            <>
              <Spinner size="xs" tone="dark" />
              <span>Saving...</span>
            </>
          ) : (
            "Save AI settings"
          )}
        </Button>
      </div>
    </form>
  );
}
