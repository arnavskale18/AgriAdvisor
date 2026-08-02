import { Lightbulb } from "lucide-react";
import type { AiInsight } from "../types";

interface Props {
  insight: AiInsight;
}

export default function AiInsightPanel({ insight }: Props) {
  return (
    <div className="rounded-card border border-accent/30 bg-accent-light p-5">
      <div className="flex items-center gap-2 mb-3">
        <Lightbulb size={16} className="text-accent" />
        <h3 className="font-semibold text-ink text-sm">Recommendation Summary</h3>
      </div>

      <p className="text-sm text-ink mb-4 leading-relaxed">{insight.summary}</p>

      <div className="mb-4">
        <p className="label-text mb-1">Why This Crop</p>
        <p className="text-sm text-ink-muted leading-relaxed">{insight.whyThisCrop}</p>
      </div>

      <div className="mb-4">
        <p className="label-text mb-2">This Week's Actions</p>
        <ul className="space-y-1.5">
          {insight.actions.map((action, i) => (
            <li key={i} className="flex items-start gap-2 text-sm text-ink">
              <input type="checkbox" className="mt-1 accent-accent" readOnly />
              {action}
            </li>
          ))}
        </ul>
      </div>

      <div>
        <p className="label-text mb-1">Market Advice</p>
        <p className="text-sm text-ink-muted leading-relaxed">{insight.marketAdvice}</p>
      </div>
    </div>
  );
}
