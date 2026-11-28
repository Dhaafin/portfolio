import AdminPageHeader from "@/components/organism/admin/shared/AdminPageHeader";
import AdminSection from "@/components/organism/admin/shared/AdminSection";
import AISettingsCard from "@/components/organism/admin/AISettingsCard";
import CVUploader from "@/components/organism/admin/CVUploader";
import { getAISettings } from "@/services/aiSettings.js";

export const metadata = {
  title: "Settings — Dhaafin",
  description: "AI assistant configuration and curriculum vitae upload.",
};

export default async function AdminSettingsPage() {
  const aiSettings = await getAISettings();
  const configuredProviders = {
    naraya: Boolean(process.env.AI_API_KEY),
    clouvia: Boolean(process.env.CLOUVIA_API_KEY),
  };

  return (
    <div className="flex flex-col gap-section">
      <AdminPageHeader
        title="Settings"
        description="AI assistant configuration and curriculum vitae."
      />

      <AdminSection
        id="ai-settings"
        title="AI assistant"
        description="Control public availability, model provider, and response temperature."
      >
        <div className="border border-light-outline-variant bg-light-surface p-lg max-w-3xl">
          <AISettingsCard
            initialSettings={aiSettings}
            configuredProviders={configuredProviders}
          />
        </div>
      </AdminSection>

      <AdminSection
        id="curriculum-vitae"
        title="Curriculum vitae"
        description="Upload a PDF to immediately replace the file served at /cv."
        className="pt-lg border-t border-light-outline-variant"
      >
        <div className="border border-light-outline-variant bg-light-surface p-lg max-w-3xl">
          <CVUploader />
        </div>
      </AdminSection>
    </div>
  );
}
