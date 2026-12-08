"use client";

import React, { useState } from "react";
import { Pencil, Plus, Trash2, X } from "lucide-react";
import { VtScadaHudCard } from "@/src/components/hud/VtScadaHudCard";
import { useMasterDataStore, type MasterRole } from "@/src/hooks/useMasterDataStore";

const ALL_PERMISSIONS = [
  "view_map",
  "ack_alarms",
  "export_reports",
  "manage_master_data",
  "manage_users",
];

export default function MasterRolesPage() {
  const { roles, commit } = useMasterDataStore();
  const [editing, setEditing] = useState<MasterRole | null>(null);
  const [isNew, setIsNew] = useState(false);

  const openCreate = () => {
    setIsNew(true);
    setEditing({
      id: `role-${Date.now()}`,
      name: "",
      description: "",
      permissions: ["view_map"],
    });
  };

  const togglePerm = (perm: string) => {
    if (!editing) return;
    const exists = editing.permissions.includes(perm);
    setEditing({
      ...editing,
      permissions: exists
        ? editing.permissions.filter((p) => p !== perm)
        : [...editing.permissions, perm],
    });
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing || !editing.name.trim()) return;
    const payload: MasterRole = { ...editing, name: editing.name.trim() };
    commit(
      (prev) => ({
        ...prev,
        roles: isNew
          ? [payload, ...prev.roles]
          : prev.roles.map((r) => (r.id === payload.id ? payload : r)),
      }),
      { action: isNew ? "CREATE_ROLE" : "UPDATE_ROLE", target: payload.name },
    );
    setEditing(null);
  };

  const handleDelete = (r: MasterRole) => {
    commit(
      (prev) => ({ ...prev, roles: prev.roles.filter((item) => item.id !== r.id) }),
      { action: "DELETE_ROLE", target: r.name },
    );
  };

  return (
    <div className="vt-circuit-bg flex h-full min-h-0 flex-1 flex-col gap-2.5 p-2.5">
      <VtScadaHudCard
        title={`Master Data — RBAC Roles (${roles.length})`}
        className="min-h-0 flex-1"
        rightSlot={
          <button
            type="button"
            onClick={openCreate}
            className="flex h-6 items-center gap-1 rounded-[3px] bg-[#005E78] px-2 text-[11px] font-semibold text-white hover:bg-[#0080FF]"
          >
            <Plus className="h-3.5 w-3.5" />
            Add Role
          </button>
        }
      >
        <div className="vt-scroll h-full overflow-auto">
          <table className="w-full border-collapse text-left text-xs">
            <thead className="sticky top-0 z-10 border-b border-[#0D4A80] bg-[#001237] text-[10px] uppercase text-[#00D4FF]">
              <tr>
                <th className="px-3 py-2">Role Name</th>
                <th className="px-3 py-2">Description</th>
                <th className="px-3 py-2">Permissions</th>
                <th className="px-3 py-2 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#0D4A80]/60">
              {roles.map((r) => (
                <tr key={r.id} className="hover:bg-[#0D4A80]/25">
                  <td className="whitespace-nowrap px-3 py-2 font-semibold text-white">
                    {r.name}
                  </td>
                  <td className="px-3 py-2 text-[#CBD5E1]">{r.description}</td>
                  <td className="px-3 py-2">
                    <div className="flex flex-wrap gap-1">
                      {r.permissions.map((p) => (
                        <span
                          key={p}
                          className="rounded-[2px] border border-[#0D4A80] bg-[#001237] px-1.5 py-0.5 font-mono text-[10px] text-[#00D4FF]"
                        >
                          {p}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="px-3 py-2 text-right">
                    <div className="inline-flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => {
                          setIsNew(false);
                          setEditing(r);
                        }}
                        aria-label={`Edit ${r.name}`}
                        className="rounded-[3px] border border-[#0D4A80] bg-[#001237] p-1 text-[#CBD5E1] hover:border-[#00D4FF] hover:text-white"
                      >
                        <Pencil className="h-3 w-3" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(r)}
                        aria-label={`Delete ${r.name}`}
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
                {isNew ? "Add RBAC Role" : `Edit ${editing.name}`}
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
              placeholder="Role Name"
              value={editing.name}
              onChange={(e) => setEditing({ ...editing, name: e.target.value })}
              className="h-8 w-full rounded-[3px] border border-[#0D4A80] bg-[#001237] px-2 text-white focus:border-[#00D4FF] focus:outline-none"
            />
            <input
              placeholder="Description"
              value={editing.description}
              onChange={(e) => setEditing({ ...editing, description: e.target.value })}
              className="h-8 w-full rounded-[3px] border border-[#0D4A80] bg-[#001237] px-2 text-white focus:border-[#00D4FF] focus:outline-none"
            />
            <div className="space-y-1.5">
              <div className="text-[11px] font-semibold text-[#94A3B8]">Permissions</div>
              <div className="grid grid-cols-2 gap-1.5">
                {ALL_PERMISSIONS.map((perm) => (
                  <label key={perm} className="flex items-center gap-2 text-[#CBD5E1]">
                    <input
                      type="checkbox"
                      checked={editing.permissions.includes(perm)}
                      onChange={() => togglePerm(perm)}
                      className="accent-[#005E78]"
                    />
                    <span className="font-mono text-[10px]">{perm}</span>
                  </label>
                ))}
              </div>
            </div>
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
