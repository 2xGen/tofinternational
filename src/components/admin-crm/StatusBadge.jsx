'use client';

import { statusById } from '@/data/crm';

const tones = {
  yellow: 'bg-tof-yellow text-tof-indigo',
  blue: 'bg-[#2374d9] text-white',
  orange: 'bg-[#F28C28] text-white',
  indigo: 'bg-tof-indigo text-tof-yellow',
  green: 'bg-[#43A66C] text-white',
  muted: 'bg-tof-indigo/10 text-tof-indigo/70',
};

export default function StatusBadge({ status, extra }) {
  const meta = statusById(status);
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold ${tones[meta.tone] || tones.muted}`}
    >
      {meta.label}
      {extra ? ` · ${extra}` : ''}
    </span>
  );
}
