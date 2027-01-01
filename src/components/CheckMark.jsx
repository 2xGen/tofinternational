import { Check } from 'lucide-react';

export default function CheckMark({ className = 'text-tof-indigo', size = 16 }) {
  return (
    <Check
      aria-hidden="true"
      size={size}
      strokeWidth={2.75}
      className={`mt-0.5 shrink-0 ${className}`}
    />
  );
}
