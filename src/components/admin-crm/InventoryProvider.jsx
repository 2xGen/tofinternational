'use client';

import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { createSeedInventory } from '@/data/inventory';
import { loadInventory, saveInventory } from '@/lib/inventoryStore';
import { todayIso, uid } from '@/lib/crmStore';

const InventoryContext = createContext(null);

export function InventoryProvider({ children }) {
  const [ready, setReady] = useState(false);
  const [data, setData] = useState(() => createSeedInventory());

  useEffect(() => {
    setData(loadInventory());
    setReady(true);
  }, []);

  const persist = useCallback((next) => {
    setData(next);
    saveInventory(next);
  }, []);

  const addOrder = useCallback(
    (payload) => {
      const order = { ...payload, id: uid('ord') };
      persist({ ...data, orders: [order, ...data.orders] });
      return order;
    },
    [data, persist],
  );

  const updateOrder = useCallback(
    (id, patch) => {
      persist({
        ...data,
        orders: data.orders.map((order) => (order.id === id ? { ...order, ...patch } : order)),
      });
    },
    [data, persist],
  );

  const deleteOrder = useCallback(
    (id) => {
      persist({
        ...data,
        orders: data.orders.filter((order) => order.id !== id),
      });
    },
    [data, persist],
  );

  const addProduct = useCallback(
    (payload) => {
      const product = {
        id: uid('prod'),
        naam: payload.naam.trim(),
        categorie: payload.categorie || 'Overig',
        eenheid: payload.eenheid || 'Per stuk',
        inkoopEx: Number(payload.inkoopEx) || 0,
        verzendingEx: Number(payload.verzendingEx) || 0,
        opmerking: payload.opmerking || '',
        builtin: false,
      };
      const start = Math.max(0, Number(payload.beginvoorraad) || 0);
      persist({
        ...data,
        products: [...(data.products || []), product],
        stock: { ...data.stock, [product.id]: start },
        movements: start
          ? [
              {
                id: uid('mov'),
                datum: todayIso(),
                itemId: product.id,
                delta: start,
                reden: 'Nieuw product toegevoegd',
                door: payload.door || 'systeem',
              },
              ...data.movements,
            ]
          : data.movements,
      });
      return product;
    },
    [data, persist],
  );

  const updateProduct = useCallback(
    (id, patch) => {
      persist({
        ...data,
        products: (data.products || []).map((product) => (product.id === id ? { ...product, ...patch } : product)),
      });
    },
    [data, persist],
  );

  const deleteProduct = useCallback(
    (id) => {
      const product = (data.products || []).find((item) => item.id === id);
      if (!product || product.builtin) return;
      const nextStock = { ...data.stock };
      delete nextStock[id];
      persist({
        ...data,
        products: data.products.filter((item) => item.id !== id),
        stock: nextStock,
        movements: (data.movements || []).filter((mov) => mov.itemId !== id),
      });
    },
    [data, persist],
  );

  const adjustStock = useCallback(
    (itemId, delta, reden, door) => {
      const amount = Number(delta) || 0;
      if (!amount) return;
      const current = Number(data.stock[itemId] || 0);
      const nextValue = Math.max(0, current + amount);
      const applied = nextValue - current;
      if (!applied) return;
      persist({
        ...data,
        stock: { ...data.stock, [itemId]: nextValue },
        movements: [
          {
            id: uid('mov'),
            datum: todayIso(),
            itemId,
            delta: applied,
            reden: reden || (applied > 0 ? 'Voorraad bijgeboekt' : 'Voorraad afgeboekt'),
            door: door || 'systeem',
          },
          ...data.movements,
        ],
      });
    },
    [data, persist],
  );

  const value = useMemo(
    () => ({ ready, data, addOrder, updateOrder, deleteOrder, addProduct, updateProduct, deleteProduct, adjustStock }),
    [ready, data, addOrder, updateOrder, deleteOrder, addProduct, updateProduct, deleteProduct, adjustStock],
  );

  return <InventoryContext.Provider value={value}>{children}</InventoryContext.Provider>;
}

export function useInventory() {
  const ctx = useContext(InventoryContext);
  if (!ctx) throw new Error('useInventory must be used within InventoryProvider');
  return ctx;
}
