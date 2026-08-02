import { RefreshCw, MapPin, Clock } from "lucide-react";
import Sidebar from "../components/layout/Sidebar";
import SoilRadarChart from "../components/charts/SoilRadarChart";
import WeatherTrendChart from "../components/charts/WeatherTrendChart";
import MarketComparisonChart from "../components/charts/MarketComparisonChart";
import CropRecommendationCard from "../components/CropRecommendationCard";
import AiInsightPanel from "../components/AiInsightPanel";
import {
  MOCK_FARM,
  MOCK_SOIL,
  MOCK_WEATHER,
  MOCK_CROPS,
  MOCK_MARKETS,
  MOCK_INSIGHT,
} from "../types";

export default function DashboardPage() {
  const primaryCrop = MOCK_CROPS.find((c) => c.isPrimary) ?? MOCK_CROPS[0];

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar farm={MOCK_FARM} activeItem="dashboard" />

      <main className="flex-1 p-8 max-w-6xl">
        <div className="flex items-start justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-ink">Dashboard</h1>
            <div className="flex items-center gap-4 mt-1.5 text-xs text-ink-muted">
              <span className="flex items-center gap-1">
                <MapPin size={12} />
                {MOCK_FARM.location}
              </span>
              <span className="flex items-center gap-1">
                <Clock size={12} />
                Last updated: {MOCK_FARM.lastUpdated}
              </span>
            </div>
          </div>
          <button className="btn-secondary text-sm flex items-center gap-1.5">
            <RefreshCw size={14} />
            Refresh Data
          </button>
        </div>

        {/* Soil + Weather row */}
        <div className="grid grid-cols-2 gap-5 mb-6">
          <div className="card p-5">
            <h2 className="font-semibold text-sm text-ink mb-3">Soil Profile</h2>
            <SoilRadarChart soil={MOCK_SOIL} />
            <div className="flex gap-6 mt-3 pt-3 border-t border-border">
              <div>
                <p className="label-text">Nitrogen</p>
                <p className="text-sm font-semibold text-ink">{MOCK_SOIL.nitrogen}</p>
              </div>
              <div>
                <p className="label-text">pH Level</p>
                <p className="text-sm font-semibold text-ink">{MOCK_SOIL.ph}</p>
              </div>
            </div>
          </div>

          <div className="card p-5">
            <div className="flex items-center justify-between mb-3">
              <h2 className="font-semibold text-sm text-ink">Weather Trend</h2>
              <span className="text-xs text-ink-muted">Last 90 Days</span>
            </div>
            <WeatherTrendChart data={MOCK_WEATHER} />
          </div>
        </div>

        {/* Crop recommendations */}
        <div className="mb-6">
          <h2 className="font-semibold text-sm text-ink mb-3">Crop Recommendations</h2>
          <div className="grid grid-cols-3 gap-5">
            {MOCK_CROPS.map((crop) => (
              <CropRecommendationCard key={crop.crop} {...crop} />
            ))}
          </div>
        </div>

        {/* Market comparison + AI Insight */}
        <div className="grid grid-cols-2 gap-5">
          <div className="card p-5">
            <h2 className="font-semibold text-sm text-ink mb-3">Market Comparison: {primaryCrop.crop}</h2>
            <MarketComparisonChart data={MOCK_MARKETS} />
          </div>

          <AiInsightPanel insight={MOCK_INSIGHT} />
        </div>
      </main>
    </div>
  );
}
