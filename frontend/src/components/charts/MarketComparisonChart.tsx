import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";
import type { MarketComparison } from "../../types";

interface Props {
  data: MarketComparison[];
}

export default function MarketComparisonChart({ data }: Props) {
  const chartData = data.map((m) => ({
    name: `${m.marketName} (${m.distanceKm}km)`,
    "Gross Price": m.grossPrice,
    "Net Price": m.netPrice,
  }));

  return (
    <ResponsiveContainer width="100%" height={220}>
      <BarChart data={chartData} layout="vertical" margin={{ top: 4, right: 16, left: 0, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" horizontal={false} />
        <XAxis type="number" tick={{ fontSize: 10, fill: "#6B7280" }} axisLine={false} tickLine={false} />
        <YAxis
          type="category"
          dataKey="name"
          tick={{ fontSize: 11, fill: "#1F2937" }}
          axisLine={false}
          tickLine={false}
          width={150}
        />
        <Tooltip contentStyle={{ borderRadius: 8, border: "1px solid #E5E7EB", fontSize: 12 }} />
        <Legend wrapperStyle={{ fontSize: 11 }} />
        <Bar dataKey="Gross Price" fill="#9CA3AF" radius={[0, 4, 4, 0]} barSize={12} />
        <Bar dataKey="Net Price" fill="#1E4D36" radius={[0, 4, 4, 0]} barSize={12} />
      </BarChart>
    </ResponsiveContainer>
  );
}
