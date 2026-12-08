"use client";

import React, { useMemo, useState } from "react";
import { Pencil, Plus, Search, Trash2, X } from "lucide-react";
import { VtScadaHudCard } from "@/src/components/hud/VtScadaHudCard";
import { useMasterDataStore, type MasterEquipment } from "@/src/hooks/useMasterDataStore";

export default function MasterEquipmentPage() {
  const { equipment, sites, commit } = useMasterDataStore();
  const [query, setQuery] = useState("");
  const [editing, setEditing] = useState<MasterEquipment | null>(null);
  const [isNew, setIsNew] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return equipment.slice(0, 150);
    return equipment
      .filter(
        (eq) =>
          eq.siteIcao.toLowerCase().includes(q) ||
          eq.name.toLowerCase().includes(q) ||
          eq.status.toLowerCase().includes(q),
      )
      .slice(0, 150);
  }, [equipment, query]);

  const openCreate = () => {
    const first = sites[0];
    setIsNew(true);
    setEditing({
      id: `eq-${Date.now()}`,
      siteCode: first?.code ?? "WIII",
      siteIcao: first?.icao ?? "WIII",
      name: "",
      status: "NORMAL",
      avail: "100.00%",
      info: "NETWORK CONNECTION NORMAL",
    });
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing || !editing.name.trim()) return;
    const siteMatch = sites.find((s) => s.code === editing.siteCode);
    const payload: MasterEquipment = {
      ...editing,
      siteIcao: siteMatch?.icao ?? editing.siteIcao,
      name: editing.name.trim().toUpperCase(),
    };
    commit(
      (prev) => ({
        ...prev,
        equipment: isNew
          ? [payload, ...prev.equipment]
          : prev.equipment.map((item) => (item.id === payload.id ? payload : item)),
      }),
      {
        action: isNew ? "CREATE_EQUIPMENT" : "UPDATE_EQUIPMENT",
        target: `${payload.siteIcao} · ${payload.name}`,
      },
    );
    setEditing(null);
  };

  const handleDelete = (item: MasterEquipment) => {
    commit(
      (prev) => ({
        ...prev,
        equipment: prev.equipment.filter((e) => e.id !== item.id),
      }),
      { action: "DELETE_EQUIPMENT", target: `${item.siteIcao} · ${item.name}` },
    );
  };

  return (
    <div className="vt-circuit-bg flex h-full min-h-0 flex-1 flex-col gap-2.5 p-2.5">
      <VtScadaHudCard
        title={`Master Data — CNS Equipment (${equipment.length} Units)`}
        className="min-h-0 flex-1"
        rightSlot={
          <div className="flex items-center gap-1.5">
            <div className="relative">
              <Search className="pointer-events-none absolute left-2 top-1/2 h-3 w-3 -translate-y-1/2 text-[#94A3B8]" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search ICAO / Unit..."
                className="h-6 w-44 rounded-[3px] border border-[#0D4A80] bg-[#001237] pl-6 pr-5 text-[11px] text-white placeholder-[#64748B] focus:border-[#00D4FF] focus:outline-none"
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
              Add Unit
            </button>
          </div>
        }
      >
        <div className="vt-scroll h-full overflow-auto">
          <table className="w-full border-collapse text-left text-xs">
            <thead className="sticky top-0 z-10 border-b border-[#0D4A80] bg-[#001237] text-[10px] uppercase text-[#00D4FF]">
              <tr>
                <th className="px-3 py-2">Site ICAO</th>
                <th className="px-3 py-2">Unit Name</th>
                <th className="px-3 py-2">Status</th>
                <th className="px-3 py-2">Availability</th>
                <th className="px-3 py-2">Operational Info</th>
                <th className="px-3 py-2 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#0D4A80]/60">
              {filtered.map((item) => (
                <tr key={item.id} className="hover:bg-[#0D4A80]/25">
                  <td className="px-3 py-1.5 font-mono font-bold text-[#00D4FF]">
                    {item.siteIcao}
                  </td>
                  <td className="px-3 py-1.5 font-mono font-semibold text-white">
                    {item.name}
                  </td>
                  <td className="px-3 py-1.5 font-mono text-[10px] text-[#7EF9A3]">
                    {item.status}
                  </td>
                  <td className="px-3 py-1.5 font-mono text-[#CBD5E1] tabular-nums">
                    {item.avail}
                  </td>
                  <td className="px-3 py-1.5 text-[11px] text-[#94A3B8]">{item.info}</td>
                  <td className="px-3 py-1.5 text-right">
                    <div className="inline-flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => {
                          setIsNew(false);
                          setEditing(item);
                        }}
                        aria-label={`Edit ${item.name}`}
                        className="rounded-[3px] border border-[#0D4A80] bg-[#001237] p-1 text-[#CBD5E1] hover:border-[#00D4FF] hover:text-white"
                      >
                        <Pencil className="h-3 w-3" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(item)}
                        aria-label={`Delete ${item.name}`}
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
                {isNew ? "Add CNS Equipment" : `Edit ${editing.name}`}
              </span>
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="text-[#94A3B8] hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <select
              value={editing.siteCode}
              onChange={(e) => setEditing({ ...editing, siteCode: e.target.value })}
              className="h-8 w-full rounded-[3px] border border-[#0D4A80] bg-[#001237] px-2 text-white focus:border-[#00D4FF] focus:outline-none"
            >
              {sites.map((s) => (
                <option key={s.code} value={s.code}>
                  {s.icao} — {s.name}
                </option>
              ))}
            </select>
            <input
              required
              placeholder="Unit Name (e.g. DVOR_CGK)"
              value={editing.name}
              onChange={(e) => setEditing({ ...editing, name: e.target.value })}
              className="h-8 w-full rounded-[3px] border border-[#0D4A80] bg-[#001237] px-2 text-white focus:border-[#00D4FF] focus:outline-none"
            />
            <div className="grid grid-cols-2 gap-2">
              <select
                value={editing.status}
                onChange={(e) =>
                  setEditing({
                    ...editing,
                    status: e.target.value as MasterEquipment["status"],
                  })
                }
                className="h-8 rounded-[3px] border border-[#0D4A80] bg-[#001237] px-2 text-white focus:border-[#00D4FF] focus:outline-none"
              >
                {(["NORMAL", "WARNING", "ALARM", "STANDBY", "OFF", "UNCOUPLE"] as const).map(
                  (st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ),
                )}
              </select>
              <input
                placeholder="Availability (e.g. 99.90%)"
                value={editing.avail}
                onChange={(e) => setEditing({ ...editing, avail: e.target.value })}
                className="h-8 rounded-[3px] border border-[#0D4A80] bg-[#001237] px-2 text-white focus:border-[#00D4FF] focus:outline-none"
              />
            </div>
            <input
              placeholder="Operational Note"
              value={editing.info}
              onChange={(e) => setEditing({ ...editing, info: e.target.value })}
              className="h-8 w-full rounded-[3px] border border-[#0D4A80] bg-[#001237] px-2 text-white focus:border-[#00D4FF] focus:outline-none"
            />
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
