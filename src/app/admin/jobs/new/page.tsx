import { JobForm } from "@/components/admin/jobs/job-form";
import { PlusCircle } from "lucide-react";

export default function NewJobPage() {
  return (
    <div className="space-y-8">
      <div className="flex items-center gap-4">
        <div className="bg-primary/10 p-3 rounded-xl">
          <PlusCircle className="w-6 h-6 text-primary" />
        </div>
        <div>
          <h1 className="text-2xl font-bold">Add New Job</h1>
          <p className="text-muted-foreground">
            Post a new government job notification to the portal.
          </p>
        </div>
      </div>
      <JobForm />
    </div>
  );
}
