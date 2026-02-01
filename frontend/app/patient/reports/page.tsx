import ReportUpload from "@/components/reports/ReportUpload";
import ReportCard from "@/components/reports/ReportCard";

export default function ReportsPage() {
  return (
    <div className="space-y-6">
      <ReportUpload />
      <div className="grid gap-4 md:grid-cols-3">
        <ReportCard title="Blood test" date="2 days ago" />
        <ReportCard title="X-ray" date="1 week ago" />
        <ReportCard title="Prescription" date="2 weeks ago" />
      </div>
    </div>
  );
}
