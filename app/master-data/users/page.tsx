"use client";

import React, { useMemo, useState } from "react";
import { Pencil, Plus, Search, Trash2, X } from "lucide-react";
import { VtScadaHudCard } from "@/src/components/hud/VtScadaHudCard";
import { useMasterDataStore, type MasterUser } from "@/src/hooks/useMasterDataStore";

export default function MasterUsersPage() {
  const { users, roles, commit } = useMasterDataStore();
  const [query, setQuery] = useState("");
  const [editing, setEditing] = useState<MasterUser | null>(null);
  const [isNew, setIsNew] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return users;
    return users.filter(
      (u) =>
        u.username.toLowerCase().includes(q) ||
        u.fullName.toLowerCase().includes(q) ||
        u.role.toLowerCase().includes(q) ||
        u.siteScope.toLowerCase().includes(q),
    );
  }, [users, query]);

  const openCreate = () => {
    setIsNew(true);
    setEditing({
      id: `u-${Date.now()}`,
      username: "",
      fullName: "",
      role: roles[0]?.name ?? "Site Operator",
      siteScope: "ALL",
      active: true,
    });
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing || !editing.username.trim()) return;
    const payload: MasterUser = {
      ...editing,
      username: editing.username.trim().toLowerCase(),
      siteScope: editing.siteScope.trim().toUpperCase() || "ALL",
    };
    commit(
      (prev) => ({
        ...prev,
        users: isNew
          ? [payload, ...prev.users]
          : prev.users.map((u) => (u.id === payload.id ? payload : u)),
      }),
      { action: isNew ? "CREATE_USER" : "UPDATE_USER", target: payload.username },
    );
    setEditing(null);
  };

  const handleDelete = (u: MasterUser) => {
    commit(
      (prev) => ({ ...prev, users: prev.users.filter((item) => item.id !== u.id) }),
      { action: "DELETE_USER", target: u.username },
    );
  };

  return (
    <div className="vt-circuit-bg flex h-full min-h-0 flex-1 flex-col gap-2.5 p-2.5">
      <VtScadaHudCard
        title={`Master Data — Operator Users (${filtered.length})`}
        className="min-h-0 flex-1"
        rightSlot={
          <div className="flex items-center gap-1.5">
            <div className="relative">
              <Search className="pointer-events-none absolute left-2 top-1/2 h-3 w-3 -translate-y-1/2 text-[#94A3B8]" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search username / role..."
                className="h-6 w-40 rounded-[3px] border border-[#0D4A80] bg-[#001237] pl-6 pr-5 text-[11px] text-white placeholder-[#64748B] focus:border-[#00D4FF] focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  className="absolute right-1.5 top-1/2 -translate-y-1/2 text-[#94A3B8] hover:text-white"
                >
                  <X className="h-3 w-3" />
                </button>
              )}
            </div>
            <button
              type="button"
              onClick={openCreate}
              className="flex h-6 items-center gap-1 rounded-[3px] bg-[#005E78] px-2 text-[11px] font-semibold text-white hover:bg-[#0080FF]"
            >
              <Plus className="h-3.5 w-3.5" />
              Add User
            </button>
          </div>
        }
      >
        <div className="vt-scroll h-full overflow-auto">
          <table className="w-full border-collapse text-left text-xs">
            <thead className="sticky top-0 z-10 border-b border-[#0D4A80] bg-[#001237] text-[10px] uppercase text-[#00D4FF]">
              <tr>
                <th className="px-3 py-2">Username</th>
                <th className="px-3 py-2">Full Name</th>
                <th className="px-3 py-2">Role</th>
                <th className="px-3 py-2">Site Scope</th>
                <th className="px-3 py-2">Status</th>
                <th className="px-3 py-2 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#0D4A80]/60">
              {filtered.map((u) => (
                <tr key={u.id} className="hover:bg-[#0D4A80]/25">
                  <td className="px-3 py-1.5 font-mono font-bold text-[#00D4FF]">
                    {u.username}
                  </td>
                  <td className="px-3 py-1.5 text-white">{u.fullName}</td>
                  <td className="px-3 py-1.5 text-[#CBD5E1]">{u.role}</td>
                  <td className="px-3 py-1.5 font-mono text-[11px] text-[#FFE875]">
                    {u.siteScope}
                  </td>
                  <td className="px-3 py-1.5 font-mono text-[10px]">
                    <span className={u.active ? "text-[#7EF9A3]" : "text-[#FCA5A5]"}>
                      {u.active ? "ACTIVE" : "DISABLED"}
                    </span>
                  </td>
                  <td className="px-3 py-1.5 text-right">
                    <div className="inline-flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => {
                          setIsNew(false);
                          setEditing(u);
                        }}
                        aria-label={`Edit ${u.username}`}
                        className="rounded-[3px] border border-[#0D4A80] bg-[#001237] p-1 text-[#CBD5E1] hover:border-[#00D4FF] hover:text-white"
                      >
                        <Pencil className="h-3 w-3" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(u)}
                        aria-label={`Delete ${u.username}`}
                        className="rounded-[3px] border border-[#0D4A80] bg-[#001237] p-1 text-[#FCA5A5] hover:border-[#EF4444]"
                      >
                        <Trash2 className="h-3 w-3" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </VtScadaHudCard>

      {editing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
          <form
            onSubmit={handleSave}
            className="w-full max-w-md space-y-3 rounded-[3px] border border-[#0D4A80] bg-[#041B44] p-4 text-xs shadow-xl"
          >
            <div className="flex items-center justify-between border-b border-[#0D4A80] pb-2">
              <span className="font-bold text-white">
                {isNew ? "Add Operator User" : `Edit ${editing.username}`}
              </span>
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="text-[#94A3B8] hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <input
              required
              placeholder="Username"
              value={editing.username}
              onChange={(e) => setEditing({ ...editing, username: e.target.value })}
              className="h-8 w-full rounded-[3px] border border-[#0D4A80] bg-[#001237] px-2 text-white focus:border-[#00D4FF] focus:outline-none"
            />
            <input
              required
              placeholder="Full Name"
              value={editing.fullName}
              onChange={(e) => setEditing({ ...editing, fullName: e.target.value })}
              className="h-8 w-full rounded-[3px] border border-[#0D4A80] bg-[#001237] px-2 text-white focus:border-[#00D4FF] focus:outline-none"
            />
            <div className="grid grid-cols-2 gap-2">
              <select
                value={editing.role}
                onChange={(e) => setEditing({ ...editing, role: e.target.value })}
                className="h-8 rounded-[3px] border border-[#0D4A80] bg-[#001237] px-2 text-white focus:border-[#00D4FF] focus:outline-none"
              >
                {roles.map((r) => (
                  <option key={r.id} value={r.name}>
                    {r.name}
                  </option>
                ))}
              </select>
              <input
                placeholder="Site Scope (ALL / WIIF / WIII)"
                value={editing.siteScope}
                onChange={(e) => setEditing({ ...editing, siteScope: e.target.value })}
                className="h-8 rounded-[3px] border border-[#0D4A80] bg-[#001237] px-2 text-white focus:border-[#00D4FF] focus:outline-none"
              />
            </div>
            <label className="flex items-center gap-2 text-[#CBD5E1]">
              <input
                type="checkbox"
                checked={editing.active}
                onChange={(e) => setEditing({ ...editing, active: e.target.checked })}
                className="accent-[#005E78]"
              />
              Account Active
            </label>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="h-7 rounded-[3px] border border-[#0D4A80] bg-[#001237] px-3 text-[#CBD5E1]"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="h-7 rounded-[3px] bg-[#005E78] px-3 font-semibold text-white hover:bg-[#0080FF]"
              >
                Save
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
