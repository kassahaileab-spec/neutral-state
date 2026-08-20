"use client";

import { Modal } from "@/components/ui/sheet";
import { useUiStore } from "@/stores/ui";
import { SIZE_GUIDE } from "@/lib/constants";

export function SizeGuideModal() {
  const open = useUiStore((s) => s.sizeGuideOpen);
  const setOpen = useUiStore((s) => s.setSizeGuideOpen);

  return (
    <Modal open={open} onClose={() => setOpen(false)} title="Size Guide" className="max-w-lg">
      <div className="max-h-[70vh] overflow-y-auto p-6">
        <p className="mb-6 text-sm leading-relaxed text-muted">
          Our cut is modern and boxy. If you prefer a cleaner fit, we recommend sizing down. All
          measurements are in centimetres.
        </p>
        {(["men", "women"] as const).map((section) => (
          <div key={section} className="mb-6">
            <h4 className="mb-3 font-display text-[0.65rem] font-bold uppercase tracking-[0.25em] text-accent">
              {section === "men" ? "Men" : "Women"}
            </h4>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-sm">
                <thead>
                  <tr>
                    {SIZE_GUIDE[section][0].map((cell, i) => (
                      <th
                        key={i}
                        className="border border-border bg-white/[0.03] px-3 py-2 text-left font-display text-[0.65rem] uppercase tracking-widest text-muted"
                      >
                        {cell}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {SIZE_GUIDE[section].slice(1).map((row, ri) => (
                    <tr key={ri}>
                      {row.map((cell, ci) => (
                        <td
                          key={ci}
                          className="border border-border px-3 py-2 text-muted"
                        >
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ))}
        <p className="text-xs text-muted-foreground">
          Need help? Our team replies within 24 hours at support@neutralstate.example.com
        </p>
      </div>
    </Modal>
  );
}