import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from "recharts";
import type { SoilProfile } from "../../types";

const LEVEL_TO_NUM: Record<"Low" | "Medium" | "High", number> = { Low: 33, Medium: 66, High: 100 };

interface Props {
  soil: SoilProfile;
}

export default function SoilRadarChart({ soil }: Props) {
  const data = [
    { metric: "pH", value: (soil.ph / 14) * 100 },
    { metric: "Nitrogen", value: LEVEL_TO_NUM[soil.nitrogen] },
    { metric: "Phosphorus", value: LEVEL_TO_NUM[soil.phosphorus] },
    { metric: "Potassium", value: LEVEL_TO_NUM[soil.potassium] },
    { metric: "Organic C", value: (soil.organicCarbonPct / 3) * 100 },
  ];

  return (
    <ResponsiveContainer width="100%" height={200}>
      <RadarChart data={data} outerRadius="75%">
        <PolarGrid stroke="#E5E7EB" />
        <PolarAngleAxis dataKey="metric" tick={{ fontSize: 11, fill: "#6B7280" }} />
        <PolarRadiusAxis tick={false} axisLine={false} domain={[0, 100]} />
        <Radar dataKey="value" stroke="#1E4D36" fill="#1E4D36" fillOpacity={0.25} strokeWidth={2} />
      </RadarChart>
    </ResponsiveContainer>
  );
}
