"use client";

import { MAX_LINES, MAX_QTY, SKU_PATTERN, type CartLine } from "@/lib/cart-types";

const KEY = "ushar.cart.v1";
const EMPTY: CartLine[] = [];

let lines: CartLine[] = EMPTY;
let loaded = false;
const listeners = new Set<() => void>();

/** Never trust what is in localStorage: drop anything malformed. */
function sanitize(input: unknown): CartLine[] {
  if (!Array.isArray(input)) return EMPTY;
  const out: CartLine[] = [];
  for (const item of input.slice(0, MAX_LINES)) {
    if (!item || typeof item !== "object") continue;
    const { sku, qty } = item as Record<string, unknown>;
    if (typeof sku !== "string" || !SKU_PATTERN.test(sku)) continue;
    if (typeof qty !== "number" || !Number.isInteger(qty) || qty < 1) continue;
    if (out.some((l) => l.sku === sku)) continue;
    out.push({ sku, qty: Math.min(qty, MAX_QTY) });
  }
  return out;
}

function load() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try {
    lines = sanitize(JSON.parse(window.localStorage.getItem(KEY) ?? "[]"));
  } catch {
    lines = EMPTY;
  }
}

function commit(next: CartLine[]) {
  lines = next;
  try {
    window.localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    /* storage full or blocked: cart still works for this visit */
  }
  listeners.forEach((l) => l());
}

export const cartStore = {
  subscribe(listener: () => void) {
    load();
    listeners.add(listener);
    const onStorage = (e: StorageEvent) => {
      if (e.key !== KEY) return;
      try {
        lines = sanitize(JSON.parse(e.newValue ?? "[]"));
      } catch {
        lines = EMPTY;
      }
      listener();
    };
    window.addEventListener("storage", onStorage);
    return () => {
      listeners.delete(listener);
      window.removeEventListener("storage", onStorage);
    };
  },
  getSnapshot: () => lines,
  getServerSnapshot: () => EMPTY,

  add(sku: string, qty = 1) {
    load();
    const existing = lines.find((l) => l.sku === sku);
    if (existing) {
      commit(lines.map((l) => (l.sku === sku ? { ...l, qty: Math.min(l.qty + qty, MAX_QTY) } : l)));
    } else if (lines.length < MAX_LINES) {
      commit([...lines, { sku, qty: Math.min(qty, MAX_QTY) }]);
    }
  },
  setQty(sku: string, qty: number) {
    if (qty < 1) return cartStore.remove(sku);
    commit(lines.map((l) => (l.sku === sku ? { ...l, qty: Math.min(qty, MAX_QTY) } : l)));
  },
  remove(sku: string) {
    commit(lines.filter((l) => l.sku !== sku));
  },
  clear() {
    commit(EMPTY);
  },
};
