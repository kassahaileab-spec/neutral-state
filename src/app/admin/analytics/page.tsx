import { AdminPageHeader, StatCard, BarChart, TableWrap, Th, Td } from "@/components/admin/admin-ui";
import { TrendingUp, DollarSign, Users, ShoppingCart } from "lucide-react";
import { products } from "@/lib/data";

const REVENUE = [4200, 6100, 4800, 8900, 9400, 8100, 10500, 12400, 9800, 13600, 11900, 14200];
const MONTHS = ["Sep", "Oct", "Nov", "Dec", "Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug"];

const TRAFFIC = [
  { source: "Organic search", visitors: 48210, conversion: 4.1 },
  { source: "Instagram / Social", visitors: 36420, conversion: 3.2 },
  { source: "Direct", visitors: 21480, conversion: 5.4 },
  { source: "Google Shopping", visitors: 18840, conversion: 2.9 },
  { source: "Email campaigns", visitors: 9240, conversion: 7.8 },
];

export default function AdminAnalyticsPage() {
  const topProducts = [...products].sort((a, b) => b.reviewCount * b.rating - a.reviewCount * a.rating).slice(0, 6);

  return (
    <div>
      <AdminPageHeader title="Analytics" description="Performance across sales, traffic and products." />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Revenue (YTD)" value="CHF 486,240" delta="+21.4% vs last year" deltaPositive icon={<DollarSign size={16} />} />
        <StatCard label="Orders (YTD)" value="2,947" delta="+17.9% vs last year" deltaPositive icon={<ShoppingCart size={16} />} />
        <StatCard label="Sessions (30d)" value="134,190" delta="+9.2% vs last month" deltaPositive icon={<Users size={16} />} />
        <StatCard label="Avg. session" value="3:42" delta="+0:18 vs last month" deltaPositive icon={<TrendingUp size={16} />} />
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <div className="border border-border bg-card p-6 lg:col-span-2">
          <h2 className="mb-6 font-display text-sm font-semibold uppercase tracking-[0.25em]">
            Revenue — 12 months
          </h2>
          <BarChart data={REVENUE} labels={MONTHS} height={180} />
        </div>

        <div className="border border-border bg-card p-6">
          <h2 className="mb-4 font-display text-sm font-semibold uppercase tracking-[0.25em]">
            Traffic sources
          </h2>
          <ul className="space-y-4">
            {TRAFFIC.map((source) => (
              <li key={source.source}>
                <div className="mb-1 flex justify-between text-sm">
                  <span className="text-muted">{source.source}</span>
                  <span className="font-display text-xs">
                    {source.visitors.toLocaleString()} · {source.conversion}%
                  </span>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                  <div
                    className="h-full rounded-full bg-accent"
                    style={{ width: `${(source.visitors / 48210) * 100}%` }}
                  />
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-6">
        <h2 className="mb-4 font-display text-sm font-semibold uppercase tracking-[0.25em]">
          Top products
        </h2>
        <TableWrap>
          <thead>
            <tr>
              <Th>Product</Th>
              <Th>Category</Th>
              <Th>Price</Th>
              <Th>Rating</Th>
              <Th>Reviews</Th>
            </tr>
          </thead>
          <tbody>
            {topProducts.map((product) => (
              <tr key={product.id} className="transition-colors hover:bg-white/[0.02]">
                <Td className="font-medium">{product.name}</Td>
                <Td className="text-muted">{product.category}</Td>
                <Td className="font-display font-semibold">CHF {product.price}</Td>
                <Td>{product.rating.toFixed(1)} ★</Td>
                <Td>{product.reviewCount}</Td>
              </tr>
            ))}
          </tbody>
        </TableWrap>
      </div>
    </div>
  );
}