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
        <div className="w-full max-w-md rounded-[3px] border border-[#0D4A80] bg-[#041B44] p-6 shadow-xl">
          <div className="mb-6 flex flex-col items-center text-center">
            <Image
              src="/dgca-logo.webp"
              alt="DGCA Indonesia"
              width={48}
              height={48}
              className="mb-3 h-12 w-12 object-contain"
            />
            <h1 className="text-lg font-bold tracking-wide text-white">
              DGCA RMMS
            </h1>
            <p className="mt-1 text-xs text-[#94A3B8]">
              Directorate General of Civil Aviation — CNS Telemetry Console
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="mb-1 block text-xs font-medium text-[#CBD5E1]">
                Operator Username
              </label>
              <div className="relative">
                <User className="pointer-events-none absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#94A3B8]" />
                <input
                  type="text"
                  value={username}
                  onChange={(e) => {
                    setUsername(e.target.value);
                    setError("");
                  }}
                  placeholder="Enter username"
                  className="h-9 w-full rounded-[3px] border border-[#0D4A80] bg-[#001237] pl-9 pr-3 text-sm text-white placeholder-[#64748B] focus:border-[#00D4FF] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium text-[#CBD5E1]">
                Password
              </label>
              <div className="relative">
                <Lock className="pointer-events-none absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#94A3B8]" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    setError("");
                  }}
                  placeholder="Enter password"
                  className="h-9 w-full rounded-[3px] border border-[#0D4A80] bg-[#001237] pl-9 pr-3 text-sm text-white placeholder-[#64748B] focus:border-[#00D4FF] focus:outline-none"
                />
              </div>
            </div>

            {error && (
              <div className="rounded-[3px] border border-[#EF4444]/60 bg-[#EF4444]/15 px-3 py-1.5 text-xs text-[#FCA5A5]">
                {error}
              </div>
            )}

            <button
              type="submit"
              className="h-9 w-full rounded-[3px] bg-[#005E78] text-sm font-semibold text-white hover:bg-[#0080FF]"
            >
              Sign In
            </button>
          </form>

          <div className="mt-5 border-t border-[#0D4A80] pt-3 text-center text-[11px] text-[#94A3B8]">
            Demo account: <code className="text-[#00D4FF]">demo</code> /{" "}
            <code className="text-[#00D4FF]">demo</code>
          </div>
        </div>
      </div>
    </div>
  );
}
