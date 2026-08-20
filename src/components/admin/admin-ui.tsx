import { cn } from "@/lib/utils";

export function AdminPageHeader({
  title,
  description,
  action,
}: {
  title: string;
  description?: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="font-display text-2xl font-semibold uppercase tracking-tight">{title}</h1>
        {description && <p className="mt-1 text-sm text-muted">{description}</p>}
      </div>
      {action}
    </div>
  );
}

export function StatCard({
  label,
  value,
  delta,
  deltaPositive,
  icon,
}: {
  label: string;
  value: string;
  delta?: string;
  deltaPositive?: boolean;
  icon?: React.ReactNode;
}) {
  return (
    <div className="border border-border bg-card p-5">
      <div className="mb-3 flex items-center justify-between">
        <span className="text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-muted">
          {label}
        </span>
        {icon && <span className="text-accent">{icon}</span>}
      </div>
      <p className="font-display text-2xl font-semibold">{value}</p>
      {delta && (
        <p
          className={cn(
            "mt-1 text-xs",
            deltaPositive === undefined ? "text-muted" : deltaPositive ? "text-emerald-400" : "text-red-400"
          )}
        >
          {delta}
        </p>
      )}
    </div>
  );
}

export function BarChart({
  data,
  labels,
  height = 140,
}: {
  data: number[];
  labels: string[];
  height?: number;
}) {
  const max = Math.max(...data, 1);
  return (
    <div>
      <div className="flex items-end gap-1.5" style={{ height }}>
        {data.map((value, i) => (
          <div key={i} className="group relative flex-1">
            <div
              className="w-full bg-accent/70 transition-colors hover:bg-accent"
              style={{ height: `${(value / max) * 100}%`, minHeight: 4 }}
            />
          </div>
        ))}
      </div>
      <div className="mt-2 flex gap-1.5">
        {labels.map((label, i) => (
          <span key={i} className="flex-1 text-center text-[0.55rem] uppercase tracking-wider text-muted-foreground">
            {label}
          </span>
        ))}
      </div>
    </div>
  );
}

export function TableWrap({ children }: { children: React.ReactNode }) {
  return (
    <div className="overflow-x-auto border border-border bg-card">
      <table className="w-full min-w-[640px] border-collapse text-sm">{children}</table>
    </div>
  );
}

export const Th = ({ children, className }: { children?: React.ReactNode; className?: string }) => (
  <th
    className={cn(
      "border-b border-border bg-white/[0.02] px-4 py-3 text-left font-display text-[0.6rem] font-bold uppercase tracking-[0.2em] text-muted",
      className
    )}
  >
    {children}
  </th>
);

export const Td = ({ children, className }: { children?: React.ReactNode; className?: string }) => (
  <td className={cn("border-b border-border px-4 py-3", className)}>{children}</td>
);