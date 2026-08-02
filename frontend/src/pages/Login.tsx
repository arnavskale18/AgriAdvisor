import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Sprout, Mail, Lock } from "lucide-react";

export default function LoginPage() {
  const [mode, setMode] = useState<"login" | "signup">("login");
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: wire to POST /auth/login or /auth/signup
    navigate("/onboarding");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background relative overflow-hidden">
      {/* subtle background pattern */}
      <svg
        className="absolute inset-0 w-full h-full opacity-[0.04]"
        aria-hidden="true"
      >
        <pattern id="wavy" width="60" height="30" patternUnits="userSpaceOnUse">
          <path d="M0 15 Q 15 0, 30 15 T 60 15" stroke="#1E4D36" fill="none" strokeWidth="1.5" />
        </pattern>
        <rect width="100%" height="100%" fill="url(#wavy)" />
      </svg>

      <div className="card w-full max-w-sm p-8 relative z-10">
        <div className="flex flex-col items-center text-center mb-6">
          <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center mb-3">
            <Sprout size={20} className="text-white" />
          </div>
          <h1 className="text-xl font-bold text-ink">AgriAdvisor</h1>
          <p className="text-xs text-primary font-medium mt-1">Precision Agriculture Intelligence</p>
        </div>

        <div className="flex border-b border-border mb-6">
          <button
            onClick={() => setMode("login")}
            className={`flex-1 pb-2.5 text-sm font-medium border-b-2 transition-colors ${
              mode === "login" ? "border-primary text-primary" : "border-transparent text-ink-muted"
            }`}
          >
            Login
          </button>
          <button
            onClick={() => setMode("signup")}
            className={`flex-1 pb-2.5 text-sm font-medium border-b-2 transition-colors ${
              mode === "signup" ? "border-primary text-primary" : "border-transparent text-ink-muted"
            }`}
          >
            Sign Up
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="label-text block mb-1.5">Email Address</label>
            <div className="relative">
              <Mail size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-faint" />
              <input type="email" placeholder="you@example.com" className="input-field pl-9" required />
            </div>
          </div>

          <div>
            <label className="label-text block mb-1.5">Password</label>
            <div className="relative">
              <Lock size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-faint" />
              <input type="password" placeholder="••••••••" className="input-field pl-9" required />
            </div>
            {mode === "login" && (
              <div className="text-right mt-1.5">
                <button type="button" className="text-xs text-accent font-medium hover:underline">
                  Forgot Password?
                </button>
              </div>
            )}
          </div>

          <button type="submit" className="btn-primary w-full">
            {mode === "login" ? "Access Dashboard" : "Create Account"}
          </button>
        </form>

        <div className="flex items-center gap-3 my-5">
          <div className="flex-1 h-px bg-border" />
          <span className="text-xs text-ink-faint">Or continue with</span>
          <div className="flex-1 h-px bg-border" />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <button className="btn-secondary text-sm">Google</button>
          <button className="btn-secondary text-sm">Apple</button>
        </div>
      </div>
    </div>
  );
}
