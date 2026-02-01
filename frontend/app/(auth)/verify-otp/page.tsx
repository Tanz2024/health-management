import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";

export default function VerifyOtpPage() {
  return (
    <div className="card p-6">
      <h1 className="text-2xl font-semibold text-heading">Verify your number</h1>
      <p className="mt-2 text-sm text-muted">Enter the 6-digit OTP sent to your phone.</p>
      <form className="mt-6 space-y-3">
        <Input placeholder="OTP" />
        <Button className="w-full">Verify</Button>
      </form>
    </div>
  );
}
