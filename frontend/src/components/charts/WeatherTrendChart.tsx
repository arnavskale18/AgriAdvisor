import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";
import type { WeatherPoint } from "../../types";

interface Props {
  data: WeatherPoint[];
}

export default function WeatherTrendChart({ data }: Props) {
  return (
    <ResponsiveContainer width="100%" height={200}>
      <LineChart data={data} margin={{ top: 4, right: 8, left: -20, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" vertical={false} />
        <XAxis dataKey="date" tick={{ fontSize: 10, fill: "#6B7280" }} axisLine={false} tickLine={false} />
        <YAxis tick={{ fontSize: 10, fill: "#6B7280" }} axisLine={false} tickLine={false} />
        <Tooltip
          contentStyle={{ borderRadius: 8, border: "1px solid #E5E7EB", fontSize: 12 }}
          labelStyle={{ color: "#1F2937", fontWeight: 600 }}
        />
        <Legend wrapperStyle={{ fontSize: 11 }} />
        <Line type="monotone" dataKey="rainfallMm" name="Rainfall (mm)" stroke="#1E4D36" strokeWidth={2} dot={false} />
        <Line type="monotone" dataKey="tempAvgC" name="Temp (°C)" stroke="#D97706" strokeWidth={2} dot={false} />
      </LineChart>
    </ResponsiveContainer>
  );
}
