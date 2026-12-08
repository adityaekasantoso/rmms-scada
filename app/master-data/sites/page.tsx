"use client";

import React, { useMemo, useState } from "react";
import { Pencil, Plus, Search, Trash2, X } from "lucide-react";
import { VtScadaHudCard } from "@/src/components/hud/VtScadaHudCard";
import { useMasterDataStore, type MasterSite } from "@/src/hooks/useMasterDataStore";

export default function MasterSitesPage() {
  const { sites, commit } = useMasterDataStore();
  const [query, setQuery] = useState("");
  const [editing, setEditing] = useState<MasterSite | null>(null);
  const [isNew, setIsNew] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return sites;
    return sites.filter(
      (s) =>
        s.icao.toLowerCase().includes(q) ||
        s.iata.toLowerCase().includes(q) ||
        s.name.toLowerCase().includes(q) ||
        s.province.toLowerCase().includes(q),
    );
  }, [sites, query]);

  const openCreate = () => {
    setIsNew(true);
    setEditing({
      code: "",
      icao: "",
      iata: "",
      name: "",
      province: "",
      connectionStatus: "CONNECTED",
    });
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing || !editing.icao.trim() || !editing.name.trim()) return;
    const icao = editing.icao.trim().toUpperCase();
    const code = editing.code.trim() || icao;
    const payload: MasterSite = { ...editing, code, icao, iata: editing.iata.trim().toUpperCase() };

    commit(
      (prev) => ({
        ...prev,
        sites: isNew
          ? [payload, ...prev.sites]
          : prev.sites.map((s) => (s.code === editing.code ? payload : s)),
      }),
      { action: isNew ? "CREATE_SITE" : "UPDATE_SITE", target: `${icao} · ${payload.name}` },
    );
    setEditing(null);
  };

  const handleDelete = (site: MasterSite) => {
    commit(
      (prev) => ({ ...prev, sites: prev.sites.filter((s) => s.code !== site.code) }),
      { action: "DELETE_SITE", target: `${site.icao} · ${site.name}` },
    );
  };

  return (
    <div className="vt-circuit-bg flex h-full min-h-0 flex-1 flex-col gap-2.5 p-2.5">
      <VtScadaHudCard
        title={`Master Data — Sites (${filtered.length})`}
        className="min-h-0 flex-1"
        rightSlot={
          <div className="flex items-center gap-1.5">
            <div className="relative">
              <Search className="pointer-events-none absolute left-2 top-1/2 h-3 w-3 -translate-y-1/2 text-[#94A3B8]" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search ICAO / Site..."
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
              Add Site
            </button>
          </div>
        }
      >
        <div className="vt-scroll h-full overflow-auto">
          <table className="w-full border-collapse text-left text-xs">
            <thead className="sticky top-0 z-10 border-b border-[#0D4A80] bg-[#001237] text-[10px] uppercase text-[#00D4FF]">
              <tr>
                <th className="px-3 py-2">ICAO</th>
                <th className="px-3 py-2">IATA</th>
                <th className="px-3 py-2">Airport Name</th>
                <th className="px-3 py-2">Province</th>
                <th className="px-3 py-2">Connection</th>
                <th className="px-3 py-2 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#0D4A80]/60">
              {filtered.map((site) => (
                <tr key={site.code} className="hover:bg-[#0D4A80]/25">
                  <td className="px-3 py-1.5 font-mono font-bold text-[#00D4FF]">{site.icao}</td>
                  <td className="px-3 py-1.5 font-mono text-[#CBD5E1]">{site.iata}</td>
                  <td className="px-3 py-1.5 font-medium text-white">{site.name}</td>
                  <td className="px-3 py-1.5 text-[#94A3B8]">{site.province}</td>
                  <td className="px-3 py-1.5 font-mono text-[10px]">
                    <span
                      className={
                        site.connectionStatus === "CONNECTED"
                          ? "text-[#7EF9A3]"
                          : "text-[#FCA5A5]"
                      }
                    >
                      {site.connectionStatus}
                    </span>
                  </td>
                  <td className="px-3 py-1.5 text-right">
                    <div className="inline-flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => {
                          setIsNew(false);
                          setEditing(site);
                        }}
                        aria-label={`Edit ${site.icao}`}
                        className="rounded-[3px] border border-[#0D4A80] bg-[#001237] p-1 text-[#CBD5E1] hover:border-[#00D4FF] hover:text-white"
                      >
                        <Pencil className="h-3 w-3" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(site)}
                        aria-label={`Delete ${site.icao}`}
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
                {isNew ? "Add Airport Site" : `Edit ${editing.icao}`}
              </span>
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="text-[#94A3B8] hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <input
                required
                placeholder="ICAO (e.g. WIII)"
                value={editing.icao}
                onChange={(e) => setEditing({ ...editing, icao: e.target.value })}
                className="h-8 rounded-[3px] border border-[#0D4A80] bg-[#001237] px-2 text-white focus:border-[#00D4FF] focus:outline-none"
              />
              <input
                required
                placeholder="IATA (e.g. CGK)"
                value={editing.iata}
                onChange={(e) => setEditing({ ...editing, iata: e.target.value })}
                className="h-8 rounded-[3px] border border-[#0D4A80] bg-[#001237] px-2 text-white focus:border-[#00D4FF] focus:outline-none"
              />
            </div>
            <input
              required
              placeholder="Airport Name"
              value={editing.name}
              onChange={(e) => setEditing({ ...editing, name: e.target.value })}
              className="h-8 w-full rounded-[3px] border border-[#0D4A80] bg-[#001237] px-2 text-white focus:border-[#00D4FF] focus:outline-none"
            />
            <input
              required
              placeholder="Province"
              value={editing.province}
              onChange={(e) => setEditing({ ...editing, province: e.target.value })}
              className="h-8 w-full rounded-[3px] border border-[#0D4A80] bg-[#001237] px-2 text-white focus:border-[#00D4FF] focus:outline-none"
            />
            <select
              value={editing.connectionStatus}
              onChange={(e) =>
                setEditing({
                  ...editing,
                  connectionStatus: e.target.value as MasterSite["connectionStatus"],
                })
              }
              className="h-8 w-full rounded-[3px] border border-[#0D4A80] bg-[#001237] px-2 text-white focus:border-[#00D4FF] focus:outline-none"
            >
              <option value="CONNECTED">CONNECTED</option>
              <option value="CONNECTION TO CENTRAL OFF">CONNECTION TO CENTRAL OFF</option>
            </select>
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
