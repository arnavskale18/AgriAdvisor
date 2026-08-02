import { Wheat } from "lucide-react";
import ConfidenceRing from "./ConfidenceRing";
import type { CropRecommendation } from "../types";

export default function CropRecommendationCard({ crop, confidencePct, suitability, isPrimary }: CropRecommendation) {
  return (
    <div
      className={`card p-5 relative ${
        isPrimary ? "border-2 border-accent" : "border border-border"
      }`}
    >
      {isPrimary && (
        <span className="absolute -top-2.5 right-4 bg-accent text-white text-[10px] font-semibold uppercase tracking-wide px-2 py-1 rounded-full">
          Primary
        </span>
      )}
      <div className="flex items-start justify-between">
        <div>
          <div className="w-8 h-8 rounded-md bg-primary/10 flex items-center justify-center mb-2">
            <Wheat size={16} className="text-primary" />
          </div>
          <h3 className="font-semibold text-ink">{crop}</h3>
          <p className={`text-xs mt-0.5 ${isPrimary ? "text-accent font-medium" : "text-ink-muted"}`}>
            {suitability}
          </p>
        </div>
        <ConfidenceRing percent={confidencePct} color={isPrimary ? "#D97706" : "#1E4D36"} />
      </div>
      <p className="text-xs text-ink-muted mt-4">Confidence Score</p>
    </div>
  );
}
