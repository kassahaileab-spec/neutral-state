"use client";

import { useState } from "react";
import { Send, Mail, Users, DollarSign } from "lucide-react";
import { AdminPageHeader, StatCard, TableWrap, Th, Td } from "@/components/admin/admin-ui";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface Campaign {
  id: string;
  name: string;
  subject: string;
  audience: string;
  sent: number;
  opened: number;
  clicked: number;
  revenue: number;
  status: "draft" | "scheduled" | "sent";
}

const INITIAL: Campaign[] = [
  { id: "e1", name: "Drop 03 — Alpine Field Shell", subject: "50 units. No restock.", audience: "All subscribers", sent: 12480, opened: 6840, clicked: 2140, revenue: 38900, status: "sent" },
  { id: "e2", name: "August Rewards Roundup", subject: "Your points are worth more", audience: "Reward members", sent: 4210, opened: 2180, clicked: 610, revenue: 14200, status: "sent" },
  { id: "e3", name: "New In: Polar Windbreaker", subject: "The in-between season, solved", audience: "All subscribers", sent: 0, opened: 0, clicked: 0, revenue: 0, status: "draft" },
  { id: "e4", name: "Abandoned cart recovery", subject: "Your Alpine Layer System awaits", audience: "Cart abandoners (24h)", sent: 1280, opened: 540, clicked: 190, revenue: 8800, status: "scheduled" },
];

export default function AdminEmailsPage() {
  const [campaigns] = useState<Campaign[]>(INITIAL);

  return (
    <div>
      <AdminPageHeader
        title="Email Campaigns"
        description="Automations, drops and recovery flows."
        action={
          <Button size="sm">
            <Mail size={14} /> New campaign
          </Button>
        }
      />

      <div className="mb-6 grid gap-4 sm:grid-cols-4">
        <StatCard label="List size" value="18,240" icon={<Users size={15} />} />
        <StatCard label="Open rate (30d)" value="52.4%" icon={<Mail size={15} />} />
        <StatCard label="Click rate (30d)" value="18.7%" icon={<Send size={15} />} />
        <StatCard label="Email revenue" value="CHF 61,900" delta="+14.2% vs last month" deltaPositive icon={<DollarSign size={15} />} />
      </div>

      <div className="mb-6 grid gap-4 sm:grid-cols-3">
        {[
          { name: "Welcome series", desc: "5 emails · On signup", enabled: true },
          { name: "Abandoned cart", desc: "3 emails · 1h/24h/72h", enabled: true },
          { name: "Post-purchase", desc: "2 emails · thank you + review", enabled: true },
        ].map((flow) => (
          <div key={flow.name} className="flex items-center justify-between border border-border bg-card p-5">
            <div>
              <p className="font-display text-sm font-semibold">{flow.name}</p>
              <p className="text-xs text-muted">{flow.desc}</p>
            </div>
            <Badge variant="success">Live</Badge>
          </div>
        ))}
      </div>

      <TableWrap>
        <thead>
          <tr>
            <Th>Campaign</Th>
            <Th>Subject</Th>
            <Th>Sent</Th>
            <Th>Opened</Th>
            <Th>Clicked</Th>
            <Th>Revenue</Th>
            <Th>Status</Th>
          </tr>
        </thead>
        <tbody>
          {campaigns.map((campaign) => (
            <tr key={campaign.id} className="transition-colors hover:bg-white/[0.02]">
              <Td className="font-medium">{campaign.name}</Td>
              <Td className="text-muted">“{campaign.subject}”</Td>
              <Td>{campaign.sent ? campaign.sent.toLocaleString() : "—"}</Td>
              <Td>{campaign.opened ? `${Math.round((campaign.opened / campaign.sent) * 100)}%` : "—"}</Td>
              <Td>{campaign.clicked ? `${Math.round((campaign.clicked / campaign.sent) * 100)}%` : "—"}</Td>
              <Td className="font-display font-semibold">{campaign.revenue ? `CHF ${campaign.revenue.toLocaleString()}` : "—"}</Td>
              <Td>
                <Badge
                  variant={campaign.status === "sent" ? "success" : campaign.status === "scheduled" ? "accent" : "default"}
                  className={cn("uppercase")}
                >
                  {campaign.status}
                </Badge>
              </Td>
            </tr>
          ))}
        </tbody>
      </TableWrap>
    </div>
  );
}