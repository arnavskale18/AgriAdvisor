import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Sprout, Tractor, Ruler, MapPin, Navigation, Loader2 } from "lucide-react";

const STATIC_MAP_BASE = "https://staticmap.openstreetmap.de/staticmap.php";

export default function OnboardingPage() {
  const [coords, setCoords] = useState<{ lat: number; lon: number } | null>(null);
  const [locating, setLocating] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();

  const handleUseLocation = () => {
    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setCoords({ lat: pos.coords.latitude, lon: pos.coords.longitude });
        setLocating(false);
      },
      () => {
        // fallback to a demo coordinate (Nashik) if permission denied
        setCoords({ lat: 19.9975, lon: 73.7898 });
        setLocating(false);
      }
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    // TODO: POST /farm with name, area, lat, lon — triggers ingestion background task
    setTimeout(() => navigate("/dashboard"), 1200);
  };

  const mapUrl = coords
    ? `${STATIC_MAP_BASE}?center=${coords.lat},${coords.lon}&zoom=14&size=600x220&markers=${coords.lat},${coords.lon},red-pushpin`
    : null;

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-6">
      <div className="card w-full max-w-md p-8">
        <div className="flex flex-col items-center text-center mb-6">
          <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center mb-3">
            <Sprout size={20} className="text-white" />
          </div>
          <h1 className="text-lg font-bold text-ink">Let's set up your farm</h1>
          <p className="text-xs text-ink-muted mt-1.5 max-w-xs">
            Provide some basic details to help AgriAdvisor tailor data and insights for your specific operation.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="label-text block mb-1.5">Farm Name</label>
            <div className="relative">
              <Tractor size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-faint" />
              <input type="text" placeholder="e.g., Green Valley Acres" className="input-field pl-9" required />
            </div>
          </div>

          <div>
            <label className="label-text block mb-1.5">Approximate Area (Hectares)</label>
            <div className="relative">
              <Ruler size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-faint" />
              <input type="number" placeholder="e.g., 150" className="input-field pl-9" required />
            </div>
          </div>

          <div>
            <p className="label-text mb-1">Location</p>
            <p className="text-xs text-ink-muted mb-2">We need your location to pull accurate weather and soil data.</p>

            <div className="rounded-control overflow-hidden border border-border bg-background relative h-40 flex items-center justify-center">
              {mapUrl ? (
                <img src={mapUrl} alt="Farm location preview" className="w-full h-full object-cover" />
              ) : (
                <MapPin size={24} className="text-ink-faint" />
              )}
              {coords && (
                <span className="absolute bottom-2 left-2 bg-black/60 text-white text-[10px] px-2 py-1 rounded">
                  Previewing near: {coords.lat.toFixed(4)}, {coords.lon.toFixed(4)}
                </span>
              )}
            </div>

            <div className="grid grid-cols-2 gap-3 mt-3">
              <button
                type="button"
                onClick={handleUseLocation}
                disabled={locating}
                className="btn-primary text-sm flex items-center justify-center gap-1.5"
              >
                {locating ? <Loader2 size={14} className="animate-spin" /> : <Navigation size={14} />}
                Use my current location
              </button>
              <button type="button" className="btn-secondary text-sm">
                Manually select location
              </button>
            </div>
          </div>

          <button type="submit" disabled={!coords || submitting} className="btn-primary w-full mt-2">
            {submitting ? "Setting things up..." : "Complete Setup"}
          </button>

          {submitting && (
            <div className="text-xs text-ink-muted space-y-1 pt-1">
              <p>Fetching soil data...</p>
              <p>Fetching weather data...</p>
            </div>
          )}
        </form>
      </div>
    </div>
  );
}
