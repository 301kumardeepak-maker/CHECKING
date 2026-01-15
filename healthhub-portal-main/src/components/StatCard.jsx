import { cn } from "@/lib/utils";

export default function StatCard({ icon: Icon, value, label, className }) {
  return (
    <div
      className={cn(
        "flex flex-col items-center p-6 rounded-2xl bg-card card-shadow text-center",
        className
      )}
    >
      <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 mb-4">
        <Icon className="h-7 w-7 text-primary" />
      </div>
      <span className="text-3xl font-bold text-foreground">{value}</span>
      <span className="text-sm text-muted-foreground mt-1">{label}</span>
    </div>
  );
}
