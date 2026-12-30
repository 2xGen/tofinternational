'use client';

import { INVENTORY_STORAGE_KEY, createSeedInventory, mergeProducts } from '@/data/inventory';

export function loadInventory() {
  if (typeof window === 'undefined') return createSeedInventory();
  try {
    const raw = window.localStorage.getItem(INVENTORY_STORAGE_KEY);
    if (!raw) {
      const seed = createSeedInventory();
      window.localStorage.setItem(INVENTORY_STORAGE_KEY, JSON.stringify(seed));
      return seed;
    }
    const parsed = JSON.parse(raw);
    const seed = createSeedInventory();
    const next = {
      products: mergeProducts(seed.products, parsed.products),
      orders: parsed.orders || seed.orders,
      stock: { ...seed.stock, ...(parsed.stock || {}) },
      movements: parsed.movements || [],
    };
    window.localStorage.setItem(INVENTORY_STORAGE_KEY, JSON.stringify(next));
    return next;
  } catch {
    return createSeedInventory();
  }
}

export function saveInventory(data) {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem(INVENTORY_STORAGE_KEY, JSON.stringify(data));
}
