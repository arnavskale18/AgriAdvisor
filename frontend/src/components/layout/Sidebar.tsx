import { LayoutDashboard, TrendingUp, Sprout, CloudSun, Settings, LogOut } from "lucide-react";
import type { FarmSummary } from "../../types";

interface SidebarProps {
  farm: FarmSummary;
  activeItem: "dashboard" | "market" | "soil" | "weather" | "settings";
}

const NAV_ITEMS = [
  { key: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { key: "market", label: "Market", icon: TrendingUp },
  { key: "soil", label: "Soil", icon: Sprout },
  { key: "weather", label: "Weather", icon: CloudSun },
  { key: "settings", label: "Settings", icon: Settings },
] as const;

export default function Sidebar({ farm, activeItem }: SidebarProps) {
  return (
    <aside className="w-64 shrink-0 bg-primary text-white flex flex-col h-screen sticky top-0">
      <div className="px-5 py-6 flex items-center gap-2">
        <div className="w-7 h-7 rounded-md bg-white/15 flex items-center justify-center">
          <Sprout size={16} />
        </div>
        <span className="font-semibold text-lg tracking-tight">AgriAdvisor</span>
      </div>

      <div className="px-5 pb-6 border-b border-white/10">
        <p className="text-sm font-medium">{farm.name}</p>
        <p className="text-xs text-white/60">{farm.location}</p>
      </div>

      <nav className="flex-1 px-3 py-4 space-y-1">
        {NAV_ITEMS.map(({ key, label, icon: Icon }) => {
          const isActive = key === activeItem;
          return (
            <button
              key={key}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-control text-sm font-medium transition-colors
                ${isActive ? "bg-white/15 text-white" : "text-white/70 hover:bg-white/10 hover:text-white"}`}
            >
              <Icon size={17} />
              {label}
            </button>
          );
        })}
      </nav>

      <div className="px-3 pb-5">
        <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-control text-sm font-medium text-white/70 hover:bg-white/10 hover:text-white transition-colors">
          <LogOut size={17} />
          Logout
        </button>
      </div>
    </aside>
  );
}
