'use client';

import React, { useEffect, useMemo, useState } from 'react';
import {
  ALL_FORMATS,
  DELIVERY_STATUSES,
  FORMAT_MAGNETS,
  MAGNET_32_SHIPPING_EX,
  MAGNET_SKUS,
  PACKAGES,
  PADEL_FORMATS,
  PAYMENT_STATUSES,
  PRODUCT_CATEGORIES,
  PRODUCT_UNITS,
  SESSION_STATUSES,
  SPORTS,
  TENNIS_FORMATS,
  YOUTH_GROUPS,
  activeOrders,
  emptyMagnets,
  euro,
  extrasForPackage,
  formatById,
  formatOrderCounts,
  formatsForOrder,
  magnetsForFormatRows,
  magnetsNeededForOrders,
  parseNlNumber,
  priceForOrder,
  stockLabel,
  withVat,
} from '@/data/inventory';
import { formatNlDate, todayIso } from '@/lib/crmStore';
import { useCrm } from '@/components/admin-crm/CrmProvider';
import { useInventory } from '@/components/admin-crm/InventoryProvider';

const field =
  'h-11 w-full rounded-xl border border-tof-indigo/15 bg-white px-3 text-sm text-tof-indigo outline-none focus:border-tof-indigo focus:ring-2 focus:ring-tof-yellow';
const th = 'whitespace-nowrap px-3 py-2 text-left text-[11px] font-semibold uppercase tracking-wide text-tof-indigo/55';
const td = 'whitespace-nowrap px-3 py-2 text-sm text-tof-indigo';

const TABS = [
  { id: 'bestellingen', label: 'Bestellingen' },
  { id: 'samenvatting', label: 'Samenvatting' },
  { id: 'voorraad', label: 'Magneten & voorraad' },
  { id: 'kosten', label: 'Materiaalkosten' },
  { id: 'mutaties', label: 'Mutaties' },
];

const addYearIso = (iso) => {
  if (!iso) return '';
  const [year, month, day] = iso.split('-');
  if (!year || !month || !day) return '';
  return `${Number(year) + 1}-${month}-${day}`;
};

const emptyOrderForm = () => ({
  bestelnummer: '',
  besteldatum: todayIso(),
  klantnaam: '',
  club: '',
  email: '',
  telefoon: '',
  adres: '',
  trainer: '',
  telefoonTrainer: '',
  sport: 'Padel',
  aantal: 1,
  pakket: 'Compleet',
  tennisPakket: 'Compleet',
  padelPakket: 'Compleet',
  jeugdgroep: 'Tot 50 jeugdspelers',
  magneetbuttons: '',
  betaalstatus: 'Openstaand',
  leverstatus: 'Nog te leveren',
  kennissessies: 'Nog te plannen',
  verloopdatum: '',
  opmerkingen: '',
});

const formFromOrder = (order) => ({
  bestelnummer: order.bestelnummer || '',
  besteldatum: order.besteldatum || todayIso(),
  klantnaam: order.klantnaam || '',
  club: order.club || '',
  email: order.email || '',
  telefoon: order.telefoon || '',
  adres: order.adres || '',
  trainer: order.trainer || '',
  telefoonTrainer: order.telefoonTrainer || '',
  sport: order.sport || 'Padel',
  aantal: order.aantal || 1,
  pakket: order.pakket || 'Compleet',
  tennisPakket: order.tennisPakket || 'Compleet',
  padelPakket: order.padelPakket || 'Compleet',
  jeugdgroep: order.jeugdgroep || 'Tot 50 jeugdspelers',
  magneetbuttons: order.magneetbuttons || '',
  betaalstatus: order.betaalstatus || 'Openstaand',
  leverstatus: order.leverstatus || 'Nog te leveren',
  kennissessies: order.kennissessies || 'Nog te plannen',
  verloopdatum: order.verloopdatum || '',
  opmerkingen: order.opmerkingen || '',
});

const buildOrderPayload = (form, fallbackNumber) => {
  const formats = formatsForOrder(form.sport, form.pakket, form.tennisPakket, form.padelPakket);
  const subtotaal = priceForOrder(form.sport, form.pakket, form.tennisPakket, form.padelPakket) * (Number(form.aantal) || 1);
  const bestelnummer = form.bestelnummer.trim() || fallbackNumber;
  return {
    ...form,
    bestelnummer,
    aantal: Number(form.aantal) || 1,
    formats,
    extras: extrasForPackage(form.pakket, form.sport, form.tennisPakket, form.padelPakket),
    subtotaal,
    verloopdatum: form.verloopdatum || addYearIso(form.besteldatum),
  };
};

function StatusPill({ children, tone = 'muted' }) {
  const tones = {
    yellow: 'bg-tof-yellow/30 text-tof-indigo',
    green: 'bg-emerald-100 text-emerald-800',
    red: 'bg-red-100 text-red-800',
    muted: 'bg-tof-indigo/8 text-tof-indigo/70',
  };
  return (
    <span className={`inline-flex rounded-full px-2 py-0.5 text-xs font-semibold ${tones[tone] || tones.muted}`}>
      {children}
    </span>
  );
}

const emptyProductForm = () => ({
  naam: '',
  categorie: 'Overig',
  eenheid: 'Per stuk',
  inkoopEx: '',
  verzendingEx: '0',
  beginvoorraad: '0',
  opmerking: '',
});

function PriceField({ value, onSave, ariaLabel }) {
  const [draft, setDraft] = useState(String(value ?? 0).replace('.', ','));
  useEffect(() => {
    setDraft(String(value ?? 0).replace('.', ','));
  }, [value]);
  return (
    <input
      aria-label={ariaLabel}
      className="h-9 w-24 rounded-lg border border-tof-indigo/15 bg-white px-2 text-sm text-tof-indigo outline-none focus:border-tof-indigo focus:ring-2 focus:ring-tof-yellow"
      inputMode="decimal"
      value={draft}
      onChange={(e) => setDraft(e.target.value)}
      onBlur={(e) => onSave(parseNlNumber(e.target.value))}
      onKeyDown={(e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          onSave(parseNlNumber(e.currentTarget.value));
          e.currentTarget.blur();
        }
      }}
    />
  );
}

function FormatChips({ formatIds }) {
  const ids = formatIds || [];
  if (!ids.length) return <span className="text-xs text-tof-indigo/45">—</span>;
  return (
    <div className="flex flex-wrap gap-1">
      {ids.map((id) => {
        const format = formatById(id);
        return (
          <span
            key={id}
            className="inline-flex rounded-full bg-white px-2 py-0.5 text-[11px] font-semibold text-tof-indigo"
          >
            {format?.label || id}
          </span>
        );
      })}
    </div>
  );
}

function OrderForm({ form, setForm, onSubmit, submitLabel }) {
  return (
    <form onSubmit={onSubmit} className="mt-4 grid gap-3 bg-white p-5 sm:grid-cols-2 lg:grid-cols-3">
      <input className={field} placeholder="Bestelnummer" value={form.bestelnummer} onChange={(e) => setForm((p) => ({ ...p, bestelnummer: e.target.value }))} />
      <input className={field} type="date" value={form.besteldatum} onChange={(e) => setForm((p) => ({ ...p, besteldatum: e.target.value }))} required />
      <input className={field} placeholder="Klantnaam *" value={form.klantnaam} onChange={(e) => setForm((p) => ({ ...p, klantnaam: e.target.value }))} required />
      <input className={field} placeholder="Club" value={form.club} onChange={(e) => setForm((p) => ({ ...p, club: e.target.value }))} />
      <input className={field} type="email" placeholder="E-mail" value={form.email} onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))} />
      <input className={field} placeholder="Telefoon" value={form.telefoon} onChange={(e) => setForm((p) => ({ ...p, telefoon: e.target.value }))} />
      <input className={`${field} sm:col-span-2`} placeholder="Adres" value={form.adres} onChange={(e) => setForm((p) => ({ ...p, adres: e.target.value }))} />
      <input className={field} placeholder="Naam trainer" value={form.trainer} onChange={(e) => setForm((p) => ({ ...p, trainer: e.target.value }))} />
      <input className={field} placeholder="Telefoon trainer" value={form.telefoonTrainer} onChange={(e) => setForm((p) => ({ ...p, telefoonTrainer: e.target.value }))} />
      <select className={field} value={form.sport} onChange={(e) => setForm((p) => ({ ...p, sport: e.target.value }))}>
        {SPORTS.map((sport) => (
          <option key={sport}>{sport}</option>
        ))}
      </select>
      {form.sport === 'Padel & Tennis' ? (
        <>
          <select className={field} value={form.tennisPakket} onChange={(e) => setForm((p) => ({ ...p, tennisPakket: e.target.value }))}>
            {PACKAGES.map((pakket) => (
              <option key={pakket} value={pakket}>Tennis {pakket}</option>
            ))}
          </select>
          <select className={field} value={form.padelPakket} onChange={(e) => setForm((p) => ({ ...p, padelPakket: e.target.value }))}>
            {PACKAGES.map((pakket) => (
              <option key={pakket} value={pakket}>Padel {pakket}</option>
            ))}
          </select>
        </>
      ) : (
        <select className={field} value={form.pakket} onChange={(e) => setForm((p) => ({ ...p, pakket: e.target.value }))}>
          {PACKAGES.map((pakket) => (
            <option key={pakket}>{pakket}</option>
          ))}
        </select>
      )}
      <input className={field} type="number" min="1" value={form.aantal} onChange={(e) => setForm((p) => ({ ...p, aantal: e.target.value }))} />
      <select className={field} value={form.jeugdgroep} onChange={(e) => setForm((p) => ({ ...p, jeugdgroep: e.target.value }))}>
        {YOUTH_GROUPS.map((group) => (
          <option key={group}>{group}</option>
        ))}
      </select>
      <input className={field} placeholder="Magneetbuttons" value={form.magneetbuttons} onChange={(e) => setForm((p) => ({ ...p, magneetbuttons: e.target.value }))} />
      <select className={field} value={form.betaalstatus} onChange={(e) => setForm((p) => ({ ...p, betaalstatus: e.target.value }))}>
        {PAYMENT_STATUSES.map((status) => (
          <option key={status}>{status}</option>
        ))}
      </select>
      <select className={field} value={form.leverstatus} onChange={(e) => setForm((p) => ({ ...p, leverstatus: e.target.value }))}>
        {DELIVERY_STATUSES.map((status) => (
          <option key={status}>{status}</option>
        ))}
      </select>
      <select className={field} value={form.kennissessies} onChange={(e) => setForm((p) => ({ ...p, kennissessies: e.target.value }))}>
        {SESSION_STATUSES.map((status) => (
          <option key={status}>{status}</option>
        ))}
      </select>
      <input className={field} type="date" value={form.verloopdatum} onChange={(e) => setForm((p) => ({ ...p, verloopdatum: e.target.value }))} />
      <input className={`${field} sm:col-span-2`} placeholder="Opmerkingen" value={form.opmerkingen} onChange={(e) => setForm((p) => ({ ...p, opmerkingen: e.target.value }))} />
      <button type="submit" className="rounded-full bg-tof-indigo px-5 py-2.5 text-sm font-semibold text-tof-yellow">
        {submitLabel}
      </button>
    </form>
  );
}

export default function AdminCrmInventoryPage() {
  const { member } = useCrm();
  const { data, addOrder, updateOrder, deleteOrder, addProduct, updateProduct, deleteProduct, adjustStock } = useInventory();
  const [tab, setTab] = useState('bestellingen');
  const [query, setQuery] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(emptyOrderForm);
  const [openOrderId, setOpenOrderId] = useState(null);
  const [editId, setEditId] = useState(null);
  const [editForm, setEditForm] = useState(emptyOrderForm);
  const [adjust, setAdjust] = useState({ itemId: 'blauw32', delta: 1, reden: '' });
  const [showProductForm, setShowProductForm] = useState(false);
  const [productForm, setProductForm] = useState(emptyProductForm);

  const orders = data.orders;
  const products = data.products || [];
  const labelFor = (itemId) => stockLabel(itemId, products);
  const filteredOrders = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return orders;
    return orders.filter((order) =>
      [order.bestelnummer, order.klantnaam, order.club, order.email, order.sport, order.pakket, order.trainer]
        .join(' ')
        .toLowerCase()
        .includes(q),
    );
  }, [orders, query]);

  const summary = useMemo(() => {
    const live = activeOrders(orders);
    const omzetEx = live.reduce((sum, o) => sum + Number(o.subtotaal || 0), 0);
    const vat = withVat(omzetEx);
    const openstaand = live
      .filter((o) => o.betaalstatus === 'Openstaand' || o.betaalstatus === 'Factuur verstuurd')
      .reduce((sum, o) => sum + withVat(o.subtotaal).totaal, 0);
    const bySport = SPORTS.map((sport) => {
      const rows = live.filter((o) => o.sport === sport);
      const ex = rows.reduce((sum, o) => sum + Number(o.subtotaal || 0), 0);
      return { sport, count: rows.length, ex, inc: withVat(ex).totaal };
    });
    const byPay = PAYMENT_STATUSES.map((status) => {
      const rows = orders.filter((o) => o.betaalstatus === status);
      const inc = rows.reduce((sum, o) => sum + withVat(o.subtotaal).totaal, 0);
      return { status, count: rows.length, inc };
    });
    const payTotal = byPay.reduce((sum, row) => sum + row.inc, 0) || 1;
    const padelCounts = formatOrderCounts(orders, PADEL_FORMATS);
    const tennisCounts = formatOrderCounts(orders, TENNIS_FORMATS);
    const soldFormats = [...PADEL_FORMATS, ...TENNIS_FORMATS].reduce(
      (sum, format) => sum + (padelCounts[format.id] || tennisCounts[format.id] || 0),
      0,
    );
    return { live, omzetEx, vat, openstaand, bySport, byPay, payTotal, padelCounts, tennisCounts, soldFormats };
  }, [orders]);

  const magnetNeed = useMemo(() => magnetsNeededForOrders(orders), [orders]);
  const padelMagnetRows = useMemo(() => magnetsForFormatRows(orders, PADEL_FORMATS), [orders]);
  const tennisMagnetRows = useMemo(() => magnetsForFormatRows(orders, TENNIS_FORMATS), [orders]);

  const stockRows = MAGNET_SKUS.map((sku) => {
    const current = Number(data.stock[sku.id] || 0);
    const needed = magnetNeed[sku.id] || 0;
    const remaining = current - needed;
    const shortage = Math.max(0, needed - current);
    return {
      ...sku,
      current,
      needed,
      remaining,
      shortage,
      status: shortage > 0 ? 'Bijbestellen' : 'Op voorraad',
    };
  });
  const stockTotals = stockRows.reduce(
    (acc, row) => ({
      current: acc.current + row.current,
      needed: acc.needed + row.needed,
      remaining: acc.remaining + row.remaining,
      shortage: acc.shortage + row.shortage,
    }),
    { current: 0, needed: 0, remaining: 0, shortage: 0 },
  );

  const builtinMagnetIds = new Set(MAGNET_SKUS.map((sku) => sku.id));
  const otherStockIds = products.filter((product) => !builtinMagnetIds.has(product.id)).map((product) => product.id);

  const costRows = useMemo(() => {
    const live = activeOrders(orders);
    const formatCounts = formatOrderCounts(orders, ALL_FORMATS);
    const magnet32Need =
      (magnetNeed.rood32 || 0) +
      (magnetNeed.blauw32 || 0) +
      (magnetNeed.wit32 || 0) +
      (magnetNeed.groen32 || 0) +
      (magnetNeed.geel32 || 0);
    const boards = live.filter((o) => (o.extras || '').toLowerCase().includes('magneetbord')).length;
    const productById = Object.fromEntries(products.map((product) => [product.id, product]));

    const toCostRow = (product, qty, shipping = 0) => {
      const inkoopEx = Number(product.inkoopEx) || 0;
      const ship = qty > 0 ? Number(shipping) || 0 : 0;
      const totalEx = inkoopEx * qty + ship;
      const vat = withVat(inkoopEx);
      return {
        id: product.id,
        materiaal: product.naam,
        categorie: product.categorie,
        eenheid: product.eenheid,
        inkoopEx,
        btwUnit: vat.btw,
        inkoopInc: vat.totaal,
        qty,
        shipping: ship,
        totalEx,
        totalInc: withVat(totalEx).totaal,
        opmerking: product.opmerking || '',
      };
    };

    const formatRows = ALL_FORMATS.map((format) => {
      const product = productById[`poster:${format.id}`] || {
        id: format.id,
        naam: `Poster · ${format.label}`,
        categorie: 'Format',
        eenheid: 'Per stuk',
        inkoopEx: 0,
        opmerking: '',
      };
      return toCostRow(
        {
          ...product,
          naam: `${format.label}${format.sport === 'tennis' ? ' · Tennis' : ' · Padel'}`,
        },
        formatCounts[format.id] || 0,
        0,
      );
    });

    let magnet32ShippingApplied = false;
    const magnetRows = MAGNET_SKUS.map((sku) => {
      const product = productById[sku.id] || {
        id: sku.id,
        naam: sku.label,
        categorie: 'Magneten',
        eenheid: 'Per stuk',
        inkoopEx: 0,
        opmerking: '',
      };
      const qty = magnetNeed[sku.id] || 0;
      let shipping = 0;
      if (sku.size === 32 && qty > 0 && magnet32Need > 0 && !magnet32ShippingApplied) {
        shipping = MAGNET_32_SHIPPING_EX;
        magnet32ShippingApplied = true;
      }
      return toCostRow(product, qty, shipping);
    });

    const accessoryRows = products
      .filter((product) => !product.builtin || (product.categorie !== 'Magneten' && product.categorie !== 'Format'))
      .map((product) => {
        const qty =
          product.id === 'whiteboard'
            ? boards
            : product.id === 'stiften-water' || product.id === 'stiften-white'
              ? 0
              : Number(data.stock[product.id] || 0);
        return toCostRow(product, qty, product.verzendingEx);
      });

    return [...formatRows, ...magnetRows, ...accessoryRows];
  }, [orders, magnetNeed, products, data.stock]);

  const costTotals = costRows.reduce(
    (acc, row) => ({
      shipping: acc.shipping + row.shipping,
      ex: acc.ex + row.totalEx,
      inc: acc.inc + row.totalInc,
    }),
    { shipping: 0, ex: 0, inc: 0 },
  );

  const nextOrderNumber = (klantnaam) =>
    `${klantnaam.trim().toUpperCase().replace(/\s+/g, '-')}-${String(orders.length + 1).padStart(2, '0')}`;

  const onCreateOrder = (e) => {
    e.preventDefault();
    addOrder(buildOrderPayload(form, nextOrderNumber(form.klantnaam)));
    setForm(emptyOrderForm());
    setShowForm(false);
  };

  const onSaveEdit = (e) => {
    e.preventDefault();
    updateOrder(editId, buildOrderPayload(editForm, nextOrderNumber(editForm.klantnaam)));
    setEditId(null);
  };

  const applyAdjust = (itemId, delta) => {
    adjustStock(itemId, delta, delta > 0 ? 'Handmatig bijgeboekt' : 'Handmatig afgeboekt', member.name);
  };

  const onCreateProduct = (e) => {
    e.preventDefault();
    if (!productForm.naam.trim()) return;
    addProduct({
      ...productForm,
      inkoopEx: parseNlNumber(productForm.inkoopEx),
      verzendingEx: parseNlNumber(productForm.verzendingEx),
      beginvoorraad: parseNlNumber(productForm.beginvoorraad),
      door: member.name,
    });
    setProductForm(emptyProductForm());
    setShowProductForm(false);
  };

  const recipeRows = (formats) =>
    formats.map((format) => {
      const recipe = FORMAT_MAGNETS[format.id] || {};
      const magnets = emptyMagnets();
      MAGNET_SKUS.forEach((sku) => {
        magnets[sku.id] = recipe[sku.id] || 0;
      });
      return { format, magnets };
    });

  return (
    <div>
      <p className="text-xs font-semibold tracking-[0.18em] text-tof-indigo/55">VOORRAAD & BESTELLINGEN</p>
      <h1 className="mt-2 font-heading text-3xl font-semibold text-tof-indigo">Klantenbestand</h1>
      <p className="mt-2 max-w-3xl text-sm text-tof-indigo/70">
        Werk hier verder vanuit het Excel-bestand: bestellingen, totalen, magneten, materiaalkosten en
        voorraadmutaties. Alles blijft lokaal bewaard tot Supabase is aangesloten.
      </p>

      <div className="mt-6 flex flex-wrap gap-2">
        {TABS.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setTab(item.id)}
            className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
              tab === item.id ? 'bg-tof-indigo text-tof-yellow' : 'bg-white text-tof-indigo hover:bg-tof-indigo/5'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {tab === 'bestellingen' ? (
        <div className="mt-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <input
              className={`${field} sm:max-w-sm`}
              placeholder="Zoek op klant, club, bestelnummer…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <button
              type="button"
              onClick={() => setShowForm((v) => !v)}
              className="rounded-full bg-tof-yellow px-5 py-2.5 text-sm font-semibold text-tof-indigo"
            >
              {showForm ? 'Formulier sluiten' : 'Bestelling toevoegen'}
            </button>
          </div>

          {showForm ? <OrderForm form={form} setForm={setForm} onSubmit={onCreateOrder} submitLabel="Opslaan" /> : null}

          <div className="mt-4 overflow-x-auto bg-white">
            <table className="min-w-[1100px] w-full border-collapse">
              <thead className="bg-[#F7F7F9]">
                <tr>
                  {['Bestelnummer', 'Datum', 'Klant', 'Club', 'Sport', 'Pakket', 'Formats', 'Excl. BTW', 'Incl. BTW', 'Betaalstatus', 'Leverstatus', 'Kennissessies', 'App t/m', ''].map((label) => (
                    <th key={label || 'acties'} className={th}>{label}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filteredOrders.map((order) => {
                  const vat = withVat(order.subtotaal);
                  const open = openOrderId === order.id;
                  return (
                    <React.Fragment key={order.id}>
                      <tr className="border-t border-tof-indigo/8 align-top">
                        <td className={td}>{order.bestelnummer}</td>
                        <td className={td}>{formatNlDate(order.besteldatum)}</td>
                        <td className={td}>
                          <p className="font-semibold">{order.klantnaam}</p>
                          <p className="text-xs text-tof-indigo/55">{order.email}</p>
                        </td>
                        <td className={td}>{order.club || '—'}</td>
                        <td className={td}>{order.sport}</td>
                        <td className={td}>
                          {order.sport === 'Padel & Tennis'
                            ? `T ${order.tennisPakket} / P ${order.padelPakket}`
                            : order.pakket}
                        </td>
                        <td className="px-3 py-2">
                          <button
                            type="button"
                            onClick={() => setOpenOrderId(open ? null : order.id)}
                            className="rounded-full bg-tof-indigo/8 px-2.5 py-1 text-xs font-semibold text-tof-indigo hover:bg-tof-indigo/12"
                          >
                            {(order.formats || []).length} formats
                          </button>
                        </td>
                        <td className={td}>{euro(vat.subtotaal)}</td>
                        <td className={td}>{euro(vat.totaal)}</td>
                        <td className={td}>
                          <select
                            className="rounded-lg border border-tof-indigo/15 bg-white px-2 py-1 text-xs"
                            value={order.betaalstatus}
                            onChange={(e) => updateOrder(order.id, { betaalstatus: e.target.value })}
                          >
                            {PAYMENT_STATUSES.map((status) => (
                              <option key={status}>{status}</option>
                            ))}
                          </select>
                        </td>
                        <td className={td}>
                          <select
                            className="rounded-lg border border-tof-indigo/15 bg-white px-2 py-1 text-xs"
                            value={order.leverstatus}
                            onChange={(e) => updateOrder(order.id, { leverstatus: e.target.value })}
                          >
                            {DELIVERY_STATUSES.map((status) => (
                              <option key={status}>{status}</option>
                            ))}
                          </select>
                        </td>
                        <td className={td}>
                          <select
                            className="rounded-lg border border-tof-indigo/15 bg-white px-2 py-1 text-xs"
                            value={order.kennissessies}
                            onChange={(e) => updateOrder(order.id, { kennissessies: e.target.value })}
                          >
                            {SESSION_STATUSES.map((status) => (
                              <option key={status}>{status}</option>
                            ))}
                          </select>
                        </td>
                        <td className={td}>{formatNlDate(order.verloopdatum)}</td>
                        <td className={td}>
                          <button
                            type="button"
                            onClick={() => setOpenOrderId(open ? null : order.id)}
                            className="text-xs font-semibold text-tof-indigo underline"
                          >
                            {open ? 'Sluiten' : 'Details'}
                          </button>
                        </td>
                      </tr>
                      {open ? (
                        <tr className="border-t border-tof-indigo/8 bg-[#F7F7F9]">
                          <td className="px-4 py-4" colSpan={14}>
                            {editId === order.id ? (
                              <OrderForm form={editForm} setForm={setEditForm} onSubmit={onSaveEdit} submitLabel="Wijzigingen opslaan" />
                            ) : (
                              <div className="grid gap-3 text-sm sm:grid-cols-2 lg:grid-cols-3">
                                <p><span className="font-semibold">Telefoon:</span> {order.telefoon || '—'}</p>
                                <p><span className="font-semibold">Adres:</span> {order.adres || '—'}</p>
                                <p><span className="font-semibold">Trainer:</span> {order.trainer || '—'} {order.telefoonTrainer ? `· ${order.telefoonTrainer}` : ''}</p>
                                <p><span className="font-semibold">Aantal:</span> {order.aantal || 1}</p>
                                <p><span className="font-semibold">Jeugdgroep:</span> {order.jeugdgroep || '—'}</p>
                                <p><span className="font-semibold">Magneetbuttons:</span> {order.magneetbuttons || '—'}</p>
                                <div className="sm:col-span-2 lg:col-span-3">
                                  <p className="mb-2 font-semibold">Formats</p>
                                  <FormatChips formatIds={order.formats} />
                                </div>
                                <p className="sm:col-span-2 lg:col-span-3"><span className="font-semibold">Extra’s:</span> {order.extras || '—'}</p>
                                <p><span className="font-semibold">BTW:</span> {euro(vat.btw)}</p>
                                <p className="sm:col-span-2"><span className="font-semibold">Opmerkingen:</span> {order.opmerkingen || '—'}</p>
                                <div className="flex gap-2 sm:col-span-2 lg:col-span-3">
                                  <button
                                    type="button"
                                    onClick={() => {
                                      setEditId(order.id);
                                      setEditForm(formFromOrder(order));
                                    }}
                                    className="rounded-full bg-tof-indigo px-4 py-2 text-xs font-semibold text-tof-yellow"
                                  >
                                    Bewerken
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => {
                                      if (window.confirm(`Bestelling ${order.bestelnummer} verwijderen?`)) {
                                        deleteOrder(order.id);
                                        setOpenOrderId(null);
                                      }
                                    }}
                                    className="rounded-full border border-tof-indigo px-4 py-2 text-xs font-semibold"
                                  >
                                    Verwijderen
                                  </button>
                                </div>
                              </div>
                            )}
                          </td>
                        </tr>
                      ) : null}
                    </React.Fragment>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      ) : null}

      {tab === 'samenvatting' ? (
        <div className="mt-6 space-y-6">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ['Totaal bestellingen', summary.live.length],
              ['Omzet excl. BTW', euro(summary.omzetEx)],
              ['Omzet incl. BTW', euro(summary.vat.totaal)],
              ['Openstaande betalingen', euro(summary.openstaand)],
            ].map(([label, value]) => (
              <div key={label} className="bg-white p-5">
                <p className="text-xs font-semibold uppercase tracking-wide text-tof-indigo/50">{label}</p>
                <p className="mt-2 font-heading text-2xl font-semibold text-tof-indigo">{value}</p>
              </div>
            ))}
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <div className="overflow-x-auto bg-white">
              <table className="w-full">
                <thead className="bg-[#F7F7F9]">
                  <tr>
                    {['Sport', 'Bestellingen', 'Excl. BTW', 'Incl. BTW'].map((label) => (
                      <th key={label} className={th}>{label}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {summary.bySport.map((row) => (
                    <tr key={row.sport} className="border-t border-tof-indigo/8">
                      <td className={td}>{row.sport}</td>
                      <td className={td}>{row.count}</td>
                      <td className={td}>{euro(row.ex)}</td>
                      <td className={td}>{euro(row.inc)}</td>
                    </tr>
                  ))}
                  <tr className="border-t border-tof-indigo/15 bg-[#F7F7F9] font-semibold">
                    <td className={td}>Totaal</td>
                    <td className={td}>{summary.live.length}</td>
                    <td className={td}>{euro(summary.omzetEx)}</td>
                    <td className={td}>{euro(summary.vat.totaal)}</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="overflow-x-auto bg-white">
              <table className="w-full">
                <thead className="bg-[#F7F7F9]">
                  <tr>
                    {['Betaalstatus', 'Aantal', 'Incl. BTW', 'Aandeel'].map((label) => (
                      <th key={label} className={th}>{label}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {summary.byPay.map((row) => (
                    <tr key={row.status} className="border-t border-tof-indigo/8">
                      <td className={td}>{row.status}</td>
                      <td className={td}>{row.count}</td>
                      <td className={td}>{euro(row.inc)}</td>
                      <td className={td}>{((row.inc / summary.payTotal) * 100).toFixed(1)}%</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="overflow-x-auto bg-white">
            <table className="w-full">
              <thead className="bg-[#F7F7F9]">
                <tr>
                  <th className={th}>Format</th>
                  <th className={th}>Aantal keer besteld</th>
                </tr>
              </thead>
              <tbody>
                {[...PADEL_FORMATS, ...TENNIS_FORMATS].map((format) => (
                  <tr key={format.id} className="border-t border-tof-indigo/8">
                    <td className={td}>{format.label} · {format.sport}</td>
                    <td className={td}>{summary.padelCounts[format.id] ?? summary.tennisCounts[format.id] ?? 0}</td>
                  </tr>
                ))}
                <tr className="border-t border-tof-indigo/15 bg-[#F7F7F9] font-semibold">
                  <td className={td}>Totaal</td>
                  <td className={td}>{summary.soldFormats}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      ) : null}

      {tab === 'voorraad' ? (
        <div className="mt-6 space-y-6">
          <div className="grid gap-3 bg-white p-5 sm:grid-cols-[1fr_8rem_1fr_auto]">
            <select className={field} value={adjust.itemId} onChange={(e) => setAdjust((p) => ({ ...p, itemId: e.target.value }))}>
              {products.map((product) => (
                <option key={product.id} value={product.id}>{product.naam}</option>
              ))}
            </select>
            <input className={field} type="number" min="1" value={adjust.delta} onChange={(e) => setAdjust((p) => ({ ...p, delta: e.target.value }))} />
            <input className={field} placeholder="Reden" value={adjust.reden} onChange={(e) => setAdjust((p) => ({ ...p, reden: e.target.value }))} />
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => {
                  adjustStock(adjust.itemId, Number(adjust.delta) || 0, adjust.reden || 'Voorraad bijgeboekt', member.name);
                  setAdjust((p) => ({ ...p, reden: '' }));
                }}
                className="rounded-full bg-tof-indigo px-4 py-2 text-sm font-semibold text-tof-yellow"
              >
                + Toevoegen
              </button>
              <button
                type="button"
                onClick={() => {
                  adjustStock(adjust.itemId, -(Number(adjust.delta) || 0), adjust.reden || 'Voorraad afgeboekt', member.name);
                  setAdjust((p) => ({ ...p, reden: '' }));
                }}
                className="rounded-full border border-tof-indigo px-4 py-2 text-sm font-semibold text-tof-indigo"
              >
                − Afboeken
              </button>
            </div>
          </div>

          <div className="bg-white p-5">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm font-semibold text-tof-indigo">Producten en prijzen</p>
                <p className="mt-1 text-xs text-tof-indigo/60">Pas de inkoopprijs per product aan, of voeg een nieuw product toe.</p>
              </div>
              <button
                type="button"
                onClick={() => setShowProductForm((v) => !v)}
                className="rounded-full bg-tof-yellow px-5 py-2.5 text-sm font-semibold text-tof-indigo"
              >
                {showProductForm ? 'Formulier sluiten' : 'Nieuw product'}
              </button>
            </div>

            {showProductForm ? (
              <form onSubmit={onCreateProduct} className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                <input className={field} placeholder="Productnaam *" value={productForm.naam} onChange={(e) => setProductForm((p) => ({ ...p, naam: e.target.value }))} required />
                <select className={field} value={productForm.categorie} onChange={(e) => setProductForm((p) => ({ ...p, categorie: e.target.value }))}>
                  {PRODUCT_CATEGORIES.map((categorie) => (
                    <option key={categorie}>{categorie}</option>
                  ))}
                </select>
                <select className={field} value={productForm.eenheid} onChange={(e) => setProductForm((p) => ({ ...p, eenheid: e.target.value }))}>
                  {PRODUCT_UNITS.map((eenheid) => (
                    <option key={eenheid}>{eenheid}</option>
                  ))}
                </select>
                <input className={field} placeholder="Inkoopprijs excl. BTW" value={productForm.inkoopEx} onChange={(e) => setProductForm((p) => ({ ...p, inkoopEx: e.target.value }))} />
                <input className={field} placeholder="Verzendkosten excl. BTW" value={productForm.verzendingEx} onChange={(e) => setProductForm((p) => ({ ...p, verzendingEx: e.target.value }))} />
                <input className={field} placeholder="Beginvoorraad" value={productForm.beginvoorraad} onChange={(e) => setProductForm((p) => ({ ...p, beginvoorraad: e.target.value }))} />
                <input className={`${field} sm:col-span-2`} placeholder="Opmerking" value={productForm.opmerking} onChange={(e) => setProductForm((p) => ({ ...p, opmerking: e.target.value }))} />
                <button type="submit" className="rounded-full bg-tof-indigo px-5 py-2.5 text-sm font-semibold text-tof-yellow">
                  Product opslaan
                </button>
              </form>
            ) : null}

            <div className="mt-4 overflow-x-auto">
              <table className="min-w-[860px] w-full">
                <thead className="bg-[#F7F7F9]">
                  <tr>
                    {['Product', 'Categorie', 'Eenheid', 'Inkoop excl.', 'Verzending', 'Voorraad', ''].map((label) => (
                      <th key={label} className={th}>{label}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {products.map((product) => (
                    <tr key={product.id} className="border-t border-tof-indigo/8">
                      <td className={td}>{product.naam}</td>
                      <td className={td}>{product.categorie}</td>
                      <td className={td}>{product.eenheid}</td>
                      <td className="px-3 py-2">
                        <PriceField
                          ariaLabel={`Inkoopprijs ${product.naam}`}
                          value={product.inkoopEx}
                          onSave={(inkoopEx) => updateProduct(product.id, { inkoopEx })}
                        />
                      </td>
                      <td className="px-3 py-2">
                        <PriceField
                          ariaLabel={`Verzendkosten ${product.naam}`}
                          value={product.verzendingEx}
                          onSave={(verzendingEx) => updateProduct(product.id, { verzendingEx })}
                        />
                      </td>
                      <td className={td}>{Number(data.stock[product.id] || 0)}</td>
                      <td className={td}>
                        {product.builtin ? null : (
                          <button
                            type="button"
                            onClick={() => {
                              if (window.confirm(`Product ${product.naam} verwijderen?`)) deleteProduct(product.id);
                            }}
                            className="text-xs font-semibold text-tof-indigo underline"
                          >
                            Verwijderen
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {[['Padel', recipeRows(PADEL_FORMATS)], ['Tennis', recipeRows(TENNIS_FORMATS)]].map(([title, rows]) => (
            <div key={`recipe-${title}`} className="overflow-x-auto bg-white">
              <p className="px-4 pt-4 text-sm font-semibold text-tof-indigo">Magneten per format {title} (recept)</p>
              <table className="mt-2 min-w-[720px] w-full">
                <thead className="bg-[#F7F7F9]">
                  <tr>
                    <th className={th}>Format</th>
                    {MAGNET_SKUS.map((sku) => (
                      <th key={sku.id} className={th}>{sku.label}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {rows.map((row) => (
                    <tr key={row.format.id} className="border-t border-tof-indigo/8">
                      <td className={td}>{row.format.label}</td>
                      {MAGNET_SKUS.map((sku) => (
                        <td key={sku.id} className={td}>{row.magnets[sku.id]}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ))}

          {[['Padel', padelMagnetRows], ['Tennis', tennisMagnetRows]].map(([title, rows]) => (
            <div key={title} className="overflow-x-auto bg-white">
              <p className="px-4 pt-4 text-sm font-semibold text-tof-indigo">Benodigde magneten per format {title}</p>
              <table className="mt-2 min-w-[720px] w-full">
                <thead className="bg-[#F7F7F9]">
                  <tr>
                    <th className={th}>Format</th>
                    <th className={th}>Besteld</th>
                    {MAGNET_SKUS.map((sku) => (
                      <th key={sku.id} className={th}>{sku.label}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {rows.map((row) => (
                    <tr key={row.format.id} className="border-t border-tof-indigo/8">
                      <td className={td}>{row.format.label}</td>
                      <td className={td}>{row.qty}</td>
                      {MAGNET_SKUS.map((sku) => (
                        <td key={sku.id} className={td}>{row.magnets[sku.id]}</td>
                      ))}
                    </tr>
                  ))}
                  <tr className="border-t border-tof-indigo/15 bg-[#F7F7F9] font-semibold">
                    <td className={td}>Totaal te leveren</td>
                    <td className={td}>{rows.reduce((sum, row) => sum + row.qty, 0)}</td>
                    {MAGNET_SKUS.map((sku) => (
                      <td key={sku.id} className={td}>{rows.reduce((sum, row) => sum + row.magnets[sku.id], 0)}</td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          ))}

          <div className="overflow-x-auto bg-white">
            <p className="px-4 pt-4 text-sm font-semibold text-tof-indigo">Actuele magneetvoorraad</p>
            <table className="mt-2 min-w-[720px] w-full">
              <thead className="bg-[#F7F7F9]">
                <tr>
                  {['Magneet', 'Huidige voorraad', 'Te leveren', 'Resterend', 'Tekort', 'Status', ''].map((label) => (
                    <th key={label || 'acties'} className={th}>{label}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {stockRows.map((row) => (
                  <tr key={row.id} className="border-t border-tof-indigo/8">
                    <td className={td}>{row.label}</td>
                    <td className={td}>{row.current}</td>
                    <td className={td}>{row.needed}</td>
                    <td className={td}>{row.remaining}</td>
                    <td className={td}>{row.shortage}</td>
                    <td className={td}>
                      <StatusPill tone={row.shortage ? 'red' : 'green'}>{row.status}</StatusPill>
                    </td>
                    <td className={td}>
                      <div className="flex gap-1">
                        <button type="button" onClick={() => applyAdjust(row.id, 1)} className="rounded-full bg-tof-indigo px-2 py-1 text-xs font-semibold text-tof-yellow">+</button>
                        <button type="button" onClick={() => applyAdjust(row.id, -1)} className="rounded-full border border-tof-indigo px-2 py-1 text-xs font-semibold">−</button>
                      </div>
                    </td>
                  </tr>
                ))}
                <tr className="border-t border-tof-indigo/15 bg-[#F7F7F9] font-semibold">
                  <td className={td}>Totaal</td>
                  <td className={td}>{stockTotals.current}</td>
                  <td className={td}>{stockTotals.needed}</td>
                  <td className={td}>{stockTotals.remaining}</td>
                  <td className={td}>{stockTotals.shortage}</td>
                  <td className={td}>
                    <StatusPill tone={stockTotals.shortage ? 'red' : 'green'}>
                      {stockTotals.shortage ? 'Bijbestellen' : 'Op voorraad'}
                    </StatusPill>
                  </td>
                  <td className={td} />
                </tr>
              </tbody>
            </table>
          </div>

          <div className="overflow-x-auto bg-white">
            <p className="px-4 pt-4 text-sm font-semibold text-tof-indigo">Posters, bord en accessoires</p>
            <table className="mt-2 w-full">
              <thead className="bg-[#F7F7F9]">
                <tr>
                  {['Item', 'Voorraad', ''].map((label) => (
                    <th key={label || 'acties'} className={th}>{label}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {otherStockIds.map((id) => (
                  <tr key={id} className="border-t border-tof-indigo/8">
                    <td className={td}>{labelFor(id)}</td>
                    <td className={td}>{Number(data.stock[id] || 0)}</td>
                    <td className={td}>
                      <div className="flex gap-1">
                        <button type="button" onClick={() => applyAdjust(id, 1)} className="rounded-full bg-tof-indigo px-2 py-1 text-xs font-semibold text-tof-yellow">+</button>
                        <button type="button" onClick={() => applyAdjust(id, -1)} className="rounded-full border border-tof-indigo px-2 py-1 text-xs font-semibold">−</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : null}

      {tab === 'kosten' ? (
        <div className="mt-6 overflow-x-auto bg-white">
          <table className="min-w-[1100px] w-full">
            <thead className="bg-[#F7F7F9]">
              <tr>
                {['Materiaal', 'Categorie', 'Eenheid', 'Inkoop excl.', 'BTW', 'Inkoop incl.', 'Aantal', 'Verzending', 'Totaal excl.', 'Totaal incl.', 'Opmerking'].map((label) => (
                  <th key={label} className={th}>{label}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {costRows.map((row) => (
                <tr key={row.id} className="border-t border-tof-indigo/8 align-top">
                  <td className={td}>{row.materiaal}</td>
                  <td className={td}>{row.categorie}</td>
                  <td className={td}>{row.eenheid}</td>
                  <td className={td}>{euro(row.inkoopEx)}</td>
                  <td className={td}>{euro(row.btwUnit)}</td>
                  <td className={td}>{euro(row.inkoopInc)}</td>
                  <td className={td}>{row.qty}</td>
                  <td className={td}>{euro(row.shipping)}</td>
                  <td className={td}>{euro(row.totalEx)}</td>
                  <td className={td}>{euro(row.totalInc)}</td>
                  <td className="max-w-xs px-3 py-2 text-xs text-tof-indigo/65">{row.opmerking || '—'}</td>
                </tr>
              ))}
              <tr className="border-t border-tof-indigo/15 bg-[#F7F7F9] font-semibold">
                <td className={td} colSpan={7}>Totaal</td>
                <td className={td}>{euro(costTotals.shipping)}</td>
                <td className={td}>{euro(costTotals.ex)}</td>
                <td className={td}>{euro(costTotals.inc)}</td>
                <td className={td} />
              </tr>
            </tbody>
          </table>
        </div>
      ) : null}

      {tab === 'mutaties' ? (
        <div className="mt-6 overflow-x-auto bg-white">
          <table className="w-full">
            <thead className="bg-[#F7F7F9]">
              <tr>
                {['Datum', 'Item', 'Mutatie', 'Reden', 'Door'].map((label) => (
                  <th key={label} className={th}>{label}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {data.movements.length ? (
                data.movements.map((mov) => (
                  <tr key={mov.id} className="border-t border-tof-indigo/8">
                    <td className={td}>{formatNlDate(mov.datum)}</td>
                    <td className={td}>{labelFor(mov.itemId)}</td>
                    <td className={td}>{mov.delta > 0 ? `+${mov.delta}` : mov.delta}</td>
                    <td className={td}>{mov.reden}</td>
                    <td className={td}>{mov.door}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td className={td} colSpan={5}>Nog geen mutaties.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      ) : null}
    </div>
  );
}
