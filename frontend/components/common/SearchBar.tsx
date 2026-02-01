import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";

export default function SearchBar() {
  return (
    <div className="flex flex-col gap-3 rounded-2xl bg-white p-4 shadow-soft md:flex-row md:items-center">
      <Input placeholder="Specialty, doctor, or condition" />
      <Input placeholder="Area or hospital" />
      <Button className="w-full md:w-auto">Search</Button>
    </div>
  );
}
