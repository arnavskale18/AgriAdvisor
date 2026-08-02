export interface SoilProfile {
  ph: number;
  nitrogen: "Low" | "Medium" | "High";
  phosphorus: "Low" | "Medium" | "High";
  potassium: "Low" | "Medium" | "High";
  organicCarbonPct: number;
}

export interface WeatherPoint {
  date: string; // ISO date
  rainfallMm: number;
  tempAvgC: number;
}

export interface CropRecommendation {
  crop: string;
  confidencePct: number;
  suitability: "High Suitability" | "Medium Suitability" | "Moderate Suitability";
  isPrimary: boolean;
}

export interface MarketComparison {
  marketName: string;
  distanceKm: number;
  grossPrice: number;
  netPrice: number;
}

export interface AiInsight {
  summary: string;
  whyThisCrop: string;
  actions: string[];
  marketAdvice: string;
}

export interface FarmSummary {
  name: string;
  location: string;
  lastUpdated: string;
}

// --- Mock data (used until the API is wired in) ---------------------------

export const MOCK_FARM: FarmSummary = {
  name: "Mahindra Farm",
  location: "Nashik, Maharashtra",
  lastUpdated: "14 mins ago",
};

export const MOCK_SOIL: SoilProfile = {
  ph: 6.5,
  nitrogen: "High",
  phosphorus: "Medium",
  potassium: "High",
  organicCarbonPct: 1.2,
};

export const MOCK_WEATHER: WeatherPoint[] = Array.from({ length: 13 }, (_, i) => ({
  date: `Week ${i + 1}`,
  rainfallMm: Math.round(20 + Math.random() * 60),
  tempAvgC: Math.round(24 + Math.random() * 8),
}));

export const MOCK_CROPS: CropRecommendation[] = [
  { crop: "Maize", confidencePct: 81, suitability: "High Suitability", isPrimary: true },
  { crop: "Millet", confidencePct: 74, suitability: "Medium Suitability", isPrimary: false },
  { crop: "Groundnut", confidencePct: 68, suitability: "Moderate Suitability", isPrimary: false },
];

export const MOCK_MARKETS: MarketComparison[] = [
  { marketName: "Lasalgaon Mandi", distanceKm: 22, grossPrice: 2210, netPrice: 2140 },
  { marketName: "Pimpalgaon Mandi", distanceKm: 35, grossPrice: 2260, netPrice: 2110 },
  { marketName: "Nashik Central", distanceKm: 12, grossPrice: 2150, netPrice: 2098 },
];

export const MOCK_INSIGHT: AiInsight = {
  summary:
    "Based on your soil's high nitrogen content and forecasted rainfall, Maize is your most profitable choice this season.",
  whyThisCrop:
    "Your soil's nitrogen and organic carbon levels closely match Maize's ideal growing conditions, and the 90-day rainfall forecast supports its water needs without irrigation stress.",
  actions: ["Apply bio-fertilizer within the next 7 days", "Monitor soil moisture weekly during flowering stage"],
  marketAdvice:
    "Lasalgaon Mandi offers the best net return after transport cost, despite Pimpalgaon's higher gross price.",
};
