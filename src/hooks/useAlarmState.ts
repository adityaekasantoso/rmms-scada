"use client";

import { useCallback, useSyncExternalStore } from "react";

const ACK_KEY = "rmms-v3-acked-alarms";
const MUTE_KEY = "rmms-v3-alarm-muted";
const EVENT_NAME = "rmms-v3-alarm-state";

function subscribe(cb: () => void) {
  if (typeof window === "undefined") return () => {};
  window.addEventListener("storage", cb);
  window.addEventListener(EVENT_NAME, cb);
  return () => {
    window.removeEventListener("storage", cb);
    window.removeEventListener(EVENT_NAME, cb);
  };
}

function getAckSnapshot(): string {
  if (typeof window === "undefined") return "[]";
  return window.sessionStorage.getItem(ACK_KEY) || "[]";
}

function getMuteSnapshot(): string {
  if (typeof window === "undefined") return "false";
  return window.sessionStorage.getItem(MUTE_KEY) || "false";
}

const getServerArray = () => "[]";
const getServerFalse = () => "false";

export function useAlarmState() {
  const ackRaw = useSyncExternalStore(subscribe, getAckSnapshot, getServerArray);
  const muteRaw = useSyncExternalStore(subscribe, getMuteSnapshot, getServerFalse);

  const ackedIds = new Set<number>(
    (() => {
      try {
        const parsed = JSON.parse(ackRaw);
        return Array.isArray(parsed) ? parsed : [];
      } catch {
        return [];
      }
    })(),
  );

  const isMuted = muteRaw === "true";

  const toggleAck = useCallback((id: number) => {
    if (typeof window === "undefined") return;
    try {
      const current: number[] = JSON.parse(window.sessionStorage.getItem(ACK_KEY) || "[]");
      const next = current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id];
      window.sessionStorage.setItem(ACK_KEY, JSON.stringify(next));
      window.dispatchEvent(new Event(EVENT_NAME));
    } catch {
      // ignore storage errors
    }
  }, []);

  const ackMany = useCallback((ids: number[]) => {
    if (typeof window === "undefined") return;
    try {
      const current: number[] = JSON.parse(window.sessionStorage.getItem(ACK_KEY) || "[]");
      const merged = Array.from(new Set([...current, ...ids]));
      window.sessionStorage.setItem(ACK_KEY, JSON.stringify(merged));
      window.dispatchEvent(new Event(EVENT_NAME));
    } catch {
      // ignore storage errors
    }
  }, []);

  const toggleMute = useCallback(() => {
    if (typeof window === "undefined") return;
    const next = window.sessionStorage.getItem(MUTE_KEY) === "true" ? "false" : "true";
    window.sessionStorage.setItem(MUTE_KEY, next);
    window.dispatchEvent(new Event(EVENT_NAME));
  }, []);

  return { ackedIds, isMuted, toggleAck, ackMany, toggleMute };
}
