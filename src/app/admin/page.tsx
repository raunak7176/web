import { DashboardStats } from "@/components/admin/dashboard-stats";
import { QuickActions } from "@/components/admin/quick-actions";
import { RecentPosts } from "@/components/admin/recent-posts";
import { AnalyticsChart } from "@/components/admin/analytics-chart";
import { RecentResults } from "@/components/admin/recent-results";

export default function AdminDashboardPage() {
  return (
    <div className="space-y-8">
      <DashboardStats />
      <QuickActions />
      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-7">
         <div className="lg:col-span-4">
           <AnalyticsChart />
         </div>
         <div className="lg:col-span-3">
           <RecentResults />
         </div>
      </div>
      <RecentPosts />
    </div>
  );
}
