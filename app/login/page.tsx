"use client";

import React, { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Lock, User } from "lucide-react";
import { setSessionUser, useMasterDataStore } from "@/src/hooks/useMasterDataStore";

export default function LoginPage() {
  const router = useRouter();
  const { commit } = useMasterDataStore();
  const [username, setUsername] = useState("demo");
  const [password, setPassword] = useState("demo");
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!username.trim() || !password.trim()) {
      setError("Username and password are required.");
      return;
    }
    setSessionUser(username.trim());
    commit((prev) => prev, { action: "SESSION_LOGIN", target: "RMMS Console" });
    router.push("/");
  };

  return (
    <div className="vt-circuit-bg flex h-full w-full flex-col">
      {/* Top Bar */}
      <div className="h-2 w-full bg-[#005E78]" />

      <div className="flex flex-1 items-center justify-center p-4">
        <div className="vt-hud-panel w-full max-w-md p-7">
          <div className="mb-6 flex flex-col items-center text-center">
            <Image
              src="/dgca-logo.webp"
              alt="DGCA Indonesia"
              width={52}
              height={52}
              className="mb-3 h-13 w-13 object-contain"
            />
            <h1 className="font-robotic text-xl font-bold tracking-wider text-white">
              DGCA <span className="text-[#00FFFF]">RMMS</span>
            </h1>
            <p className="mt-1.5 text-xs text-[#CBD5E1]">
              Directorate General of Civil Aviation — CNS Telemetry Console
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[#E2E8F0]">
                Operator Username
              </label>
              <div className="relative">
                <User className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#00D4FF]" />
                <input
                  type="text"
                  value={username}
                  onChange={(e) => {
                    setUsername(e.target.value);
                    setError("");
                  }}
                  placeholder="Enter username"
                  className="h-10 w-full rounded border border-[#00D4FF]/40 bg-[#020B1F]/80 pl-10 pr-3 text-sm text-white placeholder-[#64748B] focus:border-[#00FFFF] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[#E2E8F0]">
                Password
              </label>
              <div className="relative">
                <Lock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#00D4FF]" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    setError("");
                  }}
                  placeholder="Enter password"
                  className="h-10 w-full rounded border border-[#00D4FF]/40 bg-[#020B1F]/80 pl-10 pr-3 text-sm text-white placeholder-[#64748B] focus:border-[#00FFFF] focus:outline-none"
                />
              </div>
            </div>

            {error && (
              <div className="rounded border border-[#EF4444]/60 bg-[#EF4444]/15 px-3 py-2 text-xs text-[#FCA5A5]">
                {error}
              </div>
            )}

            <button
              type="submit"
              className="h-10 w-full rounded border border-[#00FFFF]/60 bg-[#0080FF]/40 text-sm font-bold tracking-wide text-white transition hover:bg-[#0080FF]/70"
            >
              Sign In
            </button>
          </form>

          <div className="mt-5 border-t border-[#00D4FF]/20 pt-3 text-center text-xs text-[#CBD5E1]">
            Demo account: <code className="font-mono font-bold text-[#00FFFF]">demo</code> /{" "}
            <code className="font-mono font-bold text-[#00FFFF]">demo</code>
          </div>
        </div>
      </div>
    </div>
  );
}
