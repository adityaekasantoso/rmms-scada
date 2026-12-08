"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { LogOut, Save, UserRound } from "lucide-react";
import { VtScadaHudCard } from "@/src/components/hud/VtScadaHudCard";
import { setSessionUser, useMasterDataStore } from "@/src/hooks/useMasterDataStore";

export default function ProfilePage() {
  const router = useRouter();
  const { currentUser, users, roles, commit } = useMasterDataStore();

  const userRecord = users.find((u) => u.username === currentUser) ?? users[0];
  const roleRecord = roles.find((r) => r.name === userRecord?.role);

  const [fullName, setFullName] = useState(userRecord?.fullName ?? "Demo Operator");
  const [savedMsg, setSavedMsg] = useState("");

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!userRecord) return;
    commit(
      (prev) => ({
        ...prev,
        users: prev.users.map((u) =>
          u.id === userRecord.id ? { ...u, fullName: fullName.trim() || u.fullName } : u,
        ),
      }),
      { action: "UPDATE_PROFILE", target: userRecord.username },
    );
    setSavedMsg("Profile updated.");
    setTimeout(() => setSavedMsg(""), 2500);
  };

  const handleSignOut = () => {
    setSessionUser("demo");
    router.push("/login");
  };

  return (
    <div className="vt-circuit-bg flex h-full min-h-0 flex-1 flex-col gap-2.5 overflow-y-auto p-2.5">
      <div className="mx-auto grid w-full max-w-4xl grid-cols-1 gap-2.5 md:grid-cols-2">
        <VtScadaHudCard title="Operator Account">
          <div className="space-y-4 py-2 text-xs">
            <div className="flex items-center gap-3 border-b border-[#0D4A80] pb-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-[3px] border border-[#0D4A80] bg-[#001237]">
                <UserRound className="h-5 w-5 text-[#00D4FF]" />
              </div>
              <div>
                <div className="font-mono text-sm font-bold text-white">
                  {currentUser}
                </div>
                <div className="text-[11px] text-[#94A3B8]">
                  {userRecord?.role ?? "Super Admin"} · Scope: {userRecord?.siteScope ?? "ALL"}
                </div>
              </div>
            </div>

            <form onSubmit={handleSave} className="space-y-3">
              <div>
                <label className="mb-1 block text-[11px] text-[#94A3B8]">
                  Display Name
                </label>
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="h-8 w-full rounded-[3px] border border-[#0D4A80] bg-[#001237] px-2.5 text-xs text-white focus:border-[#00D4FF] focus:outline-none"
                />
              </div>

              <div className="flex items-center justify-between pt-1">
                <button
                  type="submit"
                  className="inline-flex h-8 items-center gap-1.5 rounded-[3px] bg-[#005E78] px-3 text-xs font-semibold text-white hover:bg-[#0080FF]"
                >
                  <Save className="h-3.5 w-3.5" />
                  Save Profile
                </button>
                <button
                  type="button"
                  onClick={handleSignOut}
                  className="inline-flex h-8 items-center gap-1.5 rounded-[3px] border border-[#EF4444]/60 bg-[#EF4444]/15 px-3 text-xs font-semibold text-[#FCA5A5] hover:bg-[#EF4444]/25"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  Sign Out
                </button>
              </div>
              {savedMsg && <div className="text-[11px] text-[#7EF9A3]">{savedMsg}</div>}
            </form>
          </div>
        </VtScadaHudCard>

        <VtScadaHudCard title="Role & Permissions">
          <div className="space-y-2 py-2 text-xs">
            <div className="text-[11px] text-[#CBD5E1]">
              {roleRecord?.description ?? "Standard operator access"}
            </div>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {(roleRecord?.permissions ?? ["view_map"]).map((perm) => (
                <span
                  key={perm}
                  className="rounded-[3px] border border-[#0D4A80] bg-[#001237] px-2 py-1 font-mono text-[10px] text-[#00D4FF]"
                >
                  {perm}
                </span>
              ))}
            </div>
          </div>
        </VtScadaHudCard>
      </div>
    </div>
  );
}
