import { AdminAnalytics } from "@/components/admin/admin-analytics";

export default async function AdminAnalyticsPage({
  searchParams,
}: {
  searchParams: Promise<{ range?: string | string[] }>;
}) {
  const params = await searchParams;
  const range = Array.isArray(params.range) ? params.range[0] : params.range;

  return <AdminAnalytics view="overview" range={range === "today" || range === "7d" || range === "quarter" ? range : "30d"} />;
}
