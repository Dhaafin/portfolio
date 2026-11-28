import { db } from "@/lib/db/index.js";
import Text from "@/components/atoms/Text";
import AdminPageHeader from "@/components/organism/admin/shared/AdminPageHeader";
import AdminSection from "@/components/organism/admin/shared/AdminSection";
import AdminStatTile from "@/components/organism/admin/shared/AdminStatTile";
import AdminEmptyState from "@/components/organism/admin/shared/AdminEmptyState";

export const metadata = {
  title: "Analytics — Dhaafin",
  description: "Chatbot visitors and query activity.",
};

function formatDate(isoString) {
  if (!isoString) return "—";
  try {
    const date = new Date(isoString);
    return date.toLocaleDateString("en-US", {
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  } catch {
    return isoString;
  }
}

export default async function AdminAnalyticsPage() {
  const users = await db.query.chatUsers.findMany({
    orderBy: (chatUsers, { desc }) => [desc(chatUsers.last_active)],
  });

  const totalVisitors = users.length;
  const totalQueries = users.reduce(
    (sum, user) => sum + (Number(user.query_count) || 0),
    0
  );

  return (
    <div className="flex flex-col gap-section">
      <AdminPageHeader
        title="Analytics"
        description="Verified chatbot visitors and query activity."
        meta={`${totalVisitors} ${totalVisitors === 1 ? "visitor" : "visitors"} · ${totalQueries} ${totalQueries === 1 ? "query" : "queries"}`}
      />

      <AdminSection id="analytics-summary" title="Summary">
        <div className="grid grid-cols-1 sm:grid-cols-2 border-t border-l border-light-outline-variant">
          <AdminStatTile
            label="Verified visitors"
            value={totalVisitors}
            detail="Unique OTP-verified email addresses"
          />
          <AdminStatTile
            label="Total queries"
            value={totalQueries}
            detail="Cumulative assistant prompts recorded"
          />
        </div>
      </AdminSection>

      <AdminSection id="analytics-visitors" title="Visitor activity">
        {totalVisitors === 0 ? (
          <AdminEmptyState
            title="No verified visitors yet"
            description="Verified chatbot visitors and their query counts will appear here once someone completes OTP verification."
          />
        ) : (
          <div className="overflow-x-auto border-t border-light-outline-variant">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-light-outline-variant">
                  <th className="py-sm pr-lg font-normal">
                    <Text as="span" variant="body-sm" tone="light-muted">
                      Email address
                    </Text>
                  </th>
                  <th className="py-sm px-md font-normal">
                    <Text as="span" variant="body-sm" tone="light-muted">
                      First verified
                    </Text>
                  </th>
                  <th className="py-sm px-md font-normal text-right">
                    <Text as="span" variant="body-sm" tone="light-muted">
                      Queries
                    </Text>
                  </th>
                  <th className="py-sm pl-md font-normal text-right">
                    <Text as="span" variant="body-sm" tone="light-muted">
                      Last active
                    </Text>
                  </th>
                </tr>
              </thead>
              <tbody>
                {users.map((user) => (
                  <tr
                    key={user.email}
                    className="border-b border-light-outline-variant hover:bg-light-surface-container-low transition-colors duration-150 ease-link-hover"
                  >
                    <td className="py-md pr-lg">
                      <Text as="span" variant="body-md" tone="light">
                        {user.email}
                      </Text>
                    </td>
                    <td className="py-md px-md whitespace-nowrap">
                      <Text
                        as="span"
                        variant="body-sm"
                        tone="light-muted"
                        tabular
                      >
                        {formatDate(user.verified_at)}
                      </Text>
                    </td>
                    <td className="py-md px-md text-right whitespace-nowrap">
                      <Text as="span" variant="body-md" tone="light" tabular>
                        {user.query_count ?? 0}
                      </Text>
                    </td>
                    <td className="py-md pl-md text-right whitespace-nowrap">
                      <Text
                        as="span"
                        variant="body-sm"
                        tone="light-muted"
                        tabular
                      >
                        {formatDate(user.last_active)}
                      </Text>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </AdminSection>
    </div>
  );
}
