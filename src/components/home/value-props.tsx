import { Truck, RefreshCcw, ShieldCheck, Sparkles } from "lucide-react";

const VALUES = [
  {
    icon: <Truck size={20} />,
    title: "Free Shipping",
    text: "Worldwide on orders over CHF 150",
  },
  {
    icon: <RefreshCcw size={20} />,
    title: "30-Day Returns",
    text: "Full refunds, no questions asked",
  },
  {
    icon: <ShieldCheck size={20} />,
    title: "Swiss Quality",
    text: "Every piece inspected by hand",
  },
  {
    icon: <Sparkles size={20} />,
    title: "Responsible Materials",
    text: "Organic cotton, recycled nylon, traceable merino",
  },
];

export function ValueProps() {
  return (
    <section className="container-ns py-16 lg:py-20">
      <div className="grid grid-cols-1 gap-px overflow-hidden border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
        {VALUES.map((value) => (
          <div key={value.title} className="flex flex-col gap-3 bg-background p-6 lg:p-8">
            <span className="grid h-11 w-11 place-items-center border border-accent/40 bg-accent/10 text-accent">
              {value.icon}
            </span>
            <h3 className="font-display text-sm font-semibold uppercase tracking-wide">
              {value.title}
            </h3>
            <p className="text-xs leading-relaxed text-muted">{value.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}