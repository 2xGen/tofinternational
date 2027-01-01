'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Image from 'next/image';
import {
  INVOICE_PRODUCTS,
  INVOICE_STATUSES,
  INVOICE_VAT_MODES,
  TOF_COMPANY,
  invoiceTotals,
  nextInvoiceNumber,
} from '@/data/crm';
import { addDaysIso, formatNlDate, todayIso } from '@/lib/crmStore';
import { useCrm } from '@/components/admin-crm/CrmProvider';

const field =
  'h-11 w-full rounded-xl border border-tof-indigo/15 bg-white px-3 text-sm text-tof-indigo outline-none focus:border-tof-indigo focus:ring-2 focus:ring-tof-yellow';
const th = 'whitespace-nowrap px-3 py-2 text-left text-[11px] font-semibold uppercase tracking-wide text-tof-indigo/55';
const td = 'whitespace-nowrap px-3 py-2 text-sm text-tof-indigo';

const euro = (n) =>
  new Intl.NumberFormat('nl-NL', { style: 'currency', currency: 'EUR' }).format(Number(n) || 0);

const emptyLine = (btw = 21) => ({
  productId: 'coach',
  omschrijving: INVOICE_PRODUCTS[0].naam,
  aantal: 1,
  prijs: INVOICE_PRODUCTS[0].prijs,
  btw,
});

const emptyMeta = (invoices) => ({
  factuurnummer: nextInvoiceNumber(invoices),
  factuurdatum: todayIso(),
  vervaldatum: addDaysIso(14),
  klantnummer: '',
  tav: '',
  adres: '',
  postcodePlaats: '',
  land: 'Nederland',
  btwNummer: '',
  btwModus: 'nl',
  status: 'openstaand',
});

const lineVat = (btwModus) => (btwModus === 'verlegd' ? 0 : 21);

const invoiceFromForm = (meta, lines) => ({
  ...meta,
  regels: lines.map((line) => ({
    ...line,
    aantal: Number(line.aantal) || 0,
    prijs: Number(line.prijs) || 0,
    btw: meta.btwModus === 'verlegd' ? 0 : Number(line.btw) || 0,
  })),
});

function StatusSwitch({ value, onChange }) {
  return (
    <div className="inline-flex rounded-full bg-[#F3F3F5] p-1">
      {INVOICE_STATUSES.map((status) => (
        <button
          key={status.id}
          type="button"
          onClick={() => onChange(status.id)}
          className={`rounded-full px-3 py-1 text-xs font-semibold ${
            value === status.id ? 'bg-tof-indigo text-tof-yellow' : 'text-tof-indigo/70'
          }`}
        >
          {status.label}
        </button>
      ))}
    </div>
  );
}

export default function AdminCrmInvoicesPage() {
  const { ready, data, addInvoice, updateInvoice, deleteInvoice } = useCrm();
  const invoices = data.invoices || [];

  const [filter, setFilter] = useState('alle');
  const [editingId, setEditingId] = useState(null);
  const [meta, setMeta] = useState(() => emptyMeta([]));
  const [lines, setLines] = useState([emptyLine()]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    if (!ready || hydrated) return;
    setMeta(emptyMeta(invoices));
    setHydrated(true);
  }, [ready, hydrated, invoices]);

  const totals = useMemo(() => invoiceTotals({ regels: lines, btwModus: meta.btwModus }), [lines, meta.btwModus]);

  const summary = useMemo(() => {
    return invoices.reduce(
      (acc, invoice) => {
        const row = invoiceTotals(invoice);
        if (invoice.status === 'betaald') {
          acc.ontvangen += row.totaal;
          acc.btwOntvangen += row.btw;
        } else {
          acc.open += row.totaal;
          acc.btwOpen += row.btw;
        }
        acc.btw += row.btw;
        return acc;
      },
      { open: 0, ontvangen: 0, btw: 0, btwOpen: 0, btwOntvangen: 0 },
    );
  }, [invoices]);

  const visibleInvoices = useMemo(() => {
    if (filter === 'alle') return invoices;
    return invoices.filter((invoice) => invoice.status === filter);
  }, [filter, invoices]);

  const updateLine = (index, patch) => {
    setLines((prev) => prev.map((line, i) => (i === index ? { ...line, ...patch } : line)));
  };

  const applyVatMode = (btwModus) => {
    const btw = lineVat(btwModus);
    setMeta((prev) => ({
      ...prev,
      btwModus,
      land: btwModus === 'verlegd' && prev.land === 'Nederland' ? '' : prev.land || 'Nederland',
    }));
    setLines((prev) => prev.map((line) => ({ ...line, btw })));
  };

  const startNew = () => {
    setEditingId(null);
    setMeta(emptyMeta(invoices));
    setLines([emptyLine()]);
  };

  const openInvoice = (invoice) => {
    setEditingId(invoice.id);
    setMeta({
      factuurnummer: invoice.factuurnummer || '',
      factuurdatum: invoice.factuurdatum || todayIso(),
      vervaldatum: invoice.vervaldatum || addDaysIso(14),
      klantnummer: invoice.klantnummer || '',
      tav: invoice.tav || '',
      adres: invoice.adres || '',
      postcodePlaats: invoice.postcodePlaats || '',
      land: invoice.land || 'Nederland',
      btwNummer: invoice.btwNummer || '',
      btwModus: invoice.btwModus || 'nl',
      status: invoice.status || 'openstaand',
    });
    setLines(invoice.regels?.length ? invoice.regels.map((line) => ({ ...line })) : [emptyLine(lineVat(invoice.btwModus))]);
    document.getElementById('factuur-maker')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const onSave = () => {
    if (!meta.factuurnummer.trim() || !meta.tav.trim()) return;
    const payload = invoiceFromForm(meta, lines);
    if (editingId) {
      updateInvoice(editingId, payload);
    } else {
      const saved = addInvoice(payload);
      setEditingId(saved.id);
    }
  };

  const vatLabel =
    meta.btwModus === 'verlegd'
      ? 'Btw (0% — verlegd)'
      : lines.every((line) => Number(line.btw) === 21)
        ? 'Btw (21%)'
        : 'Btw';

  return (
    <div>
      <div className="print:hidden">
        <p className="text-xs font-semibold tracking-[0.18em] text-tof-indigo/55">FACTUREN</p>
        <h1 className="mt-2 font-heading text-3xl font-semibold text-tof-indigo">Facturen</h1>
        <p className="mt-2 max-w-2xl text-sm text-tof-indigo/70">
          Maak facturen, bewaar ze lokaal, en zet de status op openstaand of betaald. Voor internationale
          facturen kun je btw verleggen naar 0%.
        </p>

        <div className="mt-8 grid gap-3 sm:grid-cols-3">
          {[
            { label: 'Totaal open', value: euro(summary.open), hint: `${invoices.filter((i) => i.status !== 'betaald').length} ${invoices.filter((i) => i.status !== 'betaald').length === 1 ? 'factuur' : 'facturen'}` },
            { label: 'Totaal ontvangen', value: euro(summary.ontvangen), hint: `${invoices.filter((i) => i.status === 'betaald').length} ${invoices.filter((i) => i.status === 'betaald').length === 1 ? 'factuur' : 'facturen'}` },
            { label: 'BTW', value: euro(summary.btw), hint: `Open ${euro(summary.btwOpen)} · ontvangen ${euro(summary.btwOntvangen)}` },
          ].map((card) => (
            <article key={card.label} className="bg-white p-5">
              <p className="text-xs font-semibold tracking-[0.14em] text-tof-indigo/50">{card.label}</p>
              <p className="mt-2 font-heading text-3xl font-semibold text-tof-indigo">{card.value}</p>
              <p className="mt-1 text-xs text-tof-indigo/55">{card.hint}</p>
            </article>
          ))}
        </div>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-2">
            {[
              ['alle', 'Alle'],
              ['openstaand', 'Openstaand'],
              ['betaald', 'Betaald'],
            ].map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => setFilter(id)}
                className={`rounded-full px-4 py-2 text-sm font-semibold ${
                  filter === id ? 'bg-tof-indigo text-tof-yellow' : 'bg-white text-tof-indigo'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={startNew}
            className="rounded-full bg-tof-yellow px-5 py-2.5 text-sm font-semibold text-tof-indigo"
          >
            Nieuwe factuur
          </button>
        </div>

        <div className="mt-4 overflow-x-auto bg-white">
          <table className="min-w-[860px] w-full">
            <thead className="bg-[#F7F7F9]">
              <tr>
                {['Factuurnummer', 'Klant', 'Datum', 'Totaal', 'BTW', 'Status', ''].map((label) => (
                  <th key={label || 'acties'} className={th}>
                    {label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {visibleInvoices.length ? (
                visibleInvoices.map((invoice) => {
                  const row = invoiceTotals(invoice);
                  return (
                    <tr key={invoice.id} className="border-t border-tof-indigo/8">
                      <td className={td}>{invoice.factuurnummer}</td>
                      <td className={td}>
                        <p className="font-semibold">{invoice.tav || '—'}</p>
                        <p className="text-xs text-tof-indigo/55">{invoice.land || 'Nederland'}</p>
                      </td>
                      <td className={td}>{formatNlDate(invoice.factuurdatum)}</td>
                      <td className={td}>{euro(row.totaal)}</td>
                      <td className={td}>{euro(row.btw)}</td>
                      <td className={td}>
                        <StatusSwitch
                          value={invoice.status}
                          onChange={(status) => updateInvoice(invoice.id, { status })}
                        />
                      </td>
                      <td className={td}>
                        <div className="flex gap-3">
                          <button
                            type="button"
                            onClick={() => openInvoice(invoice)}
                            className="text-xs font-semibold text-tof-indigo underline"
                          >
                            Openen
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              if (window.confirm(`Factuur ${invoice.factuurnummer} verwijderen?`)) {
                                deleteInvoice(invoice.id);
                                if (editingId === invoice.id) startNew();
                              }
                            }}
                            className="text-xs font-semibold text-tof-indigo/60 underline"
                          >
                            Verwijderen
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td className={td} colSpan={7}>
                    Geen facturen in deze lijst.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <div id="factuur-maker" className="mt-10 grid gap-6 xl:grid-cols-[22rem_1fr] print:mt-0 print:block">
        <section className="h-fit bg-white p-5 print:hidden">
          <h2 className="font-heading text-lg font-semibold text-tof-indigo">
            {editingId ? 'Factuur bewerken' : 'Factuur maken'}
          </h2>
          <div className="mt-4 space-y-3">
            {[
              ['factuurnummer', 'Factuurnummer'],
              ['factuurdatum', 'Factuurdatum', 'date'],
              ['vervaldatum', 'Vervaldatum', 'date'],
              ['klantnummer', 'Klantnummer'],
              ['tav', 'Factuuradres t.a.v.'],
              ['adres', 'Adres'],
              ['postcodePlaats', 'Postcode / plaats'],
              ['land', 'Land'],
              ['btwNummer', 'Btw-nummer klant'],
            ].map(([key, label, type]) => (
              <label key={key} className="block text-sm font-semibold text-tof-indigo">
                {label}
                <input
                  type={type || 'text'}
                  className={`${field} mt-1`}
                  value={meta[key]}
                  onChange={(e) => setMeta((p) => ({ ...p, [key]: e.target.value }))}
                />
              </label>
            ))}
            <label className="block text-sm font-semibold text-tof-indigo">
              Btw
              <select className={`${field} mt-1`} value={meta.btwModus} onChange={(e) => applyVatMode(e.target.value)}>
                {INVOICE_VAT_MODES.map((mode) => (
                  <option key={mode.id} value={mode.id}>
                    {mode.label}
                  </option>
                ))}
              </select>
            </label>
            <div>
              <p className="text-sm font-semibold text-tof-indigo">Status</p>
              <div className="mt-2">
                <StatusSwitch value={meta.status} onChange={(status) => setMeta((p) => ({ ...p, status }))} />
              </div>
            </div>
          </div>

          <h3 className="mt-6 font-heading text-base font-semibold text-tof-indigo">Regels</h3>
          <div className="mt-3 space-y-3">
            {lines.map((line, index) => (
              <div key={index} className="space-y-2 bg-[#F3F3F5] p-3">
                <select
                  className={field}
                  value={line.productId}
                  onChange={(e) => {
                    const product = INVOICE_PRODUCTS.find((p) => p.id === e.target.value);
                    updateLine(index, {
                      productId: product.id,
                      omschrijving: product.naam,
                      prijs: product.prijs,
                      btw: meta.btwModus === 'verlegd' ? 0 : product.btw,
                    });
                  }}
                >
                  {INVOICE_PRODUCTS.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.naam}
                    </option>
                  ))}
                </select>
                <input
                  className={field}
                  value={line.omschrijving}
                  onChange={(e) => updateLine(index, { omschrijving: e.target.value })}
                  placeholder="Omschrijving"
                />
                <div className="grid grid-cols-3 gap-2">
                  <label className="text-xs font-semibold text-tof-indigo/60">
                    Aantal
                    <input
                      className={`${field} mt-1`}
                      type="number"
                      min="1"
                      value={line.aantal}
                      onChange={(e) => updateLine(index, { aantal: e.target.value })}
                    />
                  </label>
                  <label className="text-xs font-semibold text-tof-indigo/60">
                    Prijs
                    <input
                      className={`${field} mt-1`}
                      type="number"
                      min="0"
                      step="0.01"
                      value={line.prijs}
                      onChange={(e) => updateLine(index, { prijs: e.target.value })}
                    />
                  </label>
                  <label className="text-xs font-semibold text-tof-indigo/60">
                    Btw %
                    <input
                      className={`${field} mt-1`}
                      type="number"
                      min="0"
                      value={meta.btwModus === 'verlegd' ? 0 : line.btw}
                      disabled={meta.btwModus === 'verlegd'}
                      onChange={(e) => updateLine(index, { btw: e.target.value })}
                    />
                  </label>
                </div>
                {lines.length > 1 ? (
                  <button
                    type="button"
                    onClick={() => setLines((prev) => prev.filter((_, i) => i !== index))}
                    className="text-xs font-semibold text-tof-indigo/60 underline"
                  >
                    Regel verwijderen
                  </button>
                ) : null}
              </div>
            ))}
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setLines((prev) => [...prev, emptyLine(lineVat(meta.btwModus))])}
              className="rounded-full bg-tof-indigo px-4 py-2 text-sm font-semibold text-tof-yellow"
            >
              Regel toevoegen
            </button>
            <button
              type="button"
              onClick={onSave}
              className="rounded-full bg-tof-yellow px-4 py-2 text-sm font-semibold text-tof-indigo"
            >
              {editingId ? 'Wijzigingen opslaan' : 'Factuur opslaan'}
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="rounded-full border border-tof-indigo px-4 py-2 text-sm font-semibold text-tof-indigo"
            >
              Afdrukken
            </button>
          </div>
          {!meta.tav.trim() ? (
            <p className="mt-3 text-xs text-tof-indigo/55">Vul t.a.v. in om de factuur op te slaan.</p>
          ) : null}
        </section>

        <section id="factuur-preview" className="relative overflow-hidden bg-white shadow-[0_18px_50px_rgba(30,20,70,0.12)] print:shadow-none">
          <div className="h-3 bg-tof-yellow" />
          <div className="relative px-8 py-8 md:px-12">
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-[0.06]">
              <Image src="/tof-logo-blauw.png" alt="" width={420} height={180} className="h-40 w-auto" />
            </div>

            <div className="relative flex items-start justify-between gap-6">
              <Image src="/tof-logo-blauw.png" alt="TOF Sports" width={180} height={70} className="h-14 w-auto" />
              <h2 className="font-heading text-4xl font-semibold tracking-wide text-tof-indigo">FACTUUR</h2>
            </div>

            <div className="relative mt-10 grid gap-8 text-sm text-tof-indigo sm:grid-cols-2">
              <div className="space-y-1">
                <p>Factuuradres</p>
                <p>t.a.v. {meta.tav || '……………………'}</p>
                <p>{meta.adres || 'Adres'}</p>
                <p>{meta.postcodePlaats || 'Postcode / Plaats'}</p>
                <p>{meta.land || 'Land'}</p>
                {meta.btwNummer ? <p>Btw-nummer {meta.btwNummer}</p> : null}
              </div>
              <div className="space-y-1 sm:text-right">
                <p>Factuurnummer {meta.factuurnummer || '………………'}</p>
                <p>Factuurdatum {formatNlDate(meta.factuurdatum)}</p>
                <p>Vervaldatum {formatNlDate(meta.vervaldatum)}</p>
                <p>Klantnummer {meta.klantnummer || '………………'}</p>
              </div>
            </div>

            <table className="relative mt-12 w-full text-left text-sm text-tof-indigo">
              <thead>
                <tr className="border-b-2 border-tof-indigo">
                  <th className="py-2 font-semibold">Omschrijving</th>
                  <th className="py-2 text-right font-semibold">Aantal</th>
                  <th className="py-2 text-right font-semibold">Eenheidsprijs</th>
                  <th className="py-2 text-right font-semibold">Btw %</th>
                  <th className="py-2 text-right font-semibold">Totaal (excl. btw)</th>
                </tr>
              </thead>
              <tbody>
                {lines.map((line, i) => {
                  const total = Number(line.aantal || 0) * Number(line.prijs || 0);
                  const btw = meta.btwModus === 'verlegd' ? 0 : line.btw;
                  return (
                    <tr key={i} className="border-b border-tof-indigo/15">
                      <td className="py-3">{line.omschrijving}</td>
                      <td className="py-3 text-right">{line.aantal}</td>
                      <td className="py-3 text-right">{euro(line.prijs)}</td>
                      <td className="py-3 text-right">{btw}%</td>
                      <td className="py-3 text-right">{euro(total)}</td>
                    </tr>
                  );
                })}
                {Array.from({ length: Math.max(0, 7 - lines.length) }).map((_, i) => (
                  <tr key={`empty-${i}`} className="border-b border-tof-indigo/10">
                    <td className="py-3">&nbsp;</td>
                    <td />
                    <td />
                    <td />
                    <td />
                  </tr>
                ))}
              </tbody>
            </table>

            <div className="relative mt-6 ml-auto w-full max-w-xs text-sm text-tof-indigo">
              <div className="flex justify-between border-b border-tof-indigo/20 py-2">
                <span>Subtotaal</span>
                <span>{euro(totals.subtotaal)}</span>
              </div>
              <div className="flex justify-between border-b border-tof-indigo/20 py-2">
                <span>{vatLabel}</span>
                <span>{euro(totals.btw)}</span>
              </div>
              <div className="flex justify-between border-b-2 border-tof-indigo py-2 font-semibold">
                <span>Totaalbedrag (incl. btw)</span>
                <span>{euro(totals.totaal)}</span>
              </div>
            </div>

            <p className="relative mt-10 max-w-xl text-sm leading-relaxed text-tof-indigo">
              Wij verzoeken u vriendelijk het bovenstaande bedrag binnen 14 dagen over te maken onder
              vermelding van het factuurnummer.
            </p>
            {meta.btwModus === 'verlegd' ? (
              <p className="relative mt-3 max-w-xl text-sm leading-relaxed text-tof-indigo">
                Btw verlegd. De btw is verschuldigd door de afnemer.
                {meta.btwNummer ? ` Btw-nummer afnemer: ${meta.btwNummer}.` : ''}
              </p>
            ) : null}
          </div>

          <div className="relative overflow-hidden bg-tof-indigo px-8 py-6 text-xs text-white md:px-12">
            <Image
              src="/hero-pie.png"
              alt=""
              width={120}
              height={120}
              className="pointer-events-none absolute -left-8 -top-4 h-20 w-20 opacity-30"
            />
            <Image
              src="/hero-pie.png"
              alt=""
              width={140}
              height={140}
              className="pointer-events-none absolute -right-6 -bottom-8 h-24 w-24 opacity-30"
            />
            <div className="relative grid gap-4 sm:grid-cols-5">
              <p className="font-semibold">{TOF_COMPANY.name}</p>
              <div>
                <p className="font-semibold">Adresgegevens</p>
                <p className="mt-1 text-white/75">
                  {TOF_COMPANY.address}
                  <br />
                  {TOF_COMPANY.postcode} {TOF_COMPANY.city}
                </p>
              </div>
              <div>
                <p className="font-semibold">KVK</p>
                <p className="mt-1">{TOF_COMPANY.kvk}</p>
                <p className="mt-2 font-semibold">BTW</p>
                <p className="mt-1">{TOF_COMPANY.btw}</p>
              </div>
              <div>
                <p className="font-semibold">IBAN</p>
                <p className="mt-1">{TOF_COMPANY.iban}</p>
              </div>
              <div>
                <p className="font-semibold">Contact</p>
                <p className="mt-1 text-white/75">
                  {TOF_COMPANY.phone}
                  <br />
                  {TOF_COMPANY.email}
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
