import React, { useState } from 'react';

export type SlabTone = 'slate' | 'aqua' | 'blush' | 'neutral' | 'white' | 'navy';

const SLAB_TONES: Record<SlabTone, string> = {
  slate: 'bg-[#eef3f8] text-[#0f172a]',
  aqua: 'bg-[#e2f4f3] text-[#0f172a]',
  blush: 'bg-[#fcebf3] text-[#6b123b]',
  neutral: 'bg-[#f1f5f9] text-[#0f172a]',
  white: 'bg-white text-[#0f172a]',
  navy: 'bg-[#0f172a] text-[#f8fafc]'
};

/** C05 Flat Tonal M3 Slab — tight 6px radius, borderless, zero drop shadows */
export function Slab({
  tone = 'slate',
  className = '',
  children
}: {
  tone?: SlabTone;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={`rounded-[6px] border-none shadow-none ${SLAB_TONES[tone]} ${className}`}>
      {children}
    </div>
  );
}

/** Midnight Navy Squircle Section Badge */
export function SquircleBadge({
  label,
  accent = 'aqua'
}: {
  label: string;
  accent?: 'aqua' | 'rose' | 'teal';
}) {
  const cls =
    accent === 'rose'
      ? 'bg-[#0f172a] text-[#ff7eb6]'
      : accent === 'teal'
        ? 'bg-[#155e75] text-[#d2f4f2]'
        : 'bg-[#0f172a] text-[#34d5d0]';
  return (
    <span className={`inline-flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-[9px] font-semibold text-[13px] ${cls}`}>
      {label}
    </span>
  );
}

/** M3 Full-Pill Button (Sentence Case, 500 Medium) */
export function PillButton({
  variant = 'primary',
  className = '',
  children,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'aqua' | 'tonal' | 'blush' | 'outlined' | 'text';
}) {
  const variants = {
    primary: 'bg-[#0f172a] text-white hover:bg-[#1e293b]',
    aqua: 'bg-[#34d5d0] text-[#0f172a] hover:opacity-90',
    tonal: 'bg-[#d2f4f2] text-[#0f172a] hover:opacity-90',
    blush: 'bg-[#ffe4ef] text-[#6b123b] hover:opacity-90',
    outlined: 'border border-[#cbd5e1] text-[#0f172a] hover:bg-[#f1f5f9]',
    text: 'text-[#155e75] hover:bg-[#d2f4f2]/50'
  };
  return (
    <button
      {...props}
      className={`inline-flex items-center justify-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-medium transition-colors cursor-pointer ${variants[variant]} ${className}`}
    >
      {children}
    </button>
  );
}

/** 8px-Radius Filter Chip with Leading Checkmark */
export function FilterChip({
  label,
  active,
  onToggle
}: {
  label: string;
  active: boolean;
  onToggle: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onToggle}
      className={`inline-flex items-center gap-1.5 rounded-[8px] px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
        active
          ? 'bg-[#d2f4f2] text-[#0f172a] border border-transparent'
          : 'bg-white text-[#475569] border border-[#cbd5e1]'
      }`}
    >
      {active && <span className="text-[#155e75]">✓</span>}
      <span>{label}</span>
    </button>
  );
}

/** Inline SVG Trend Sparkline for Tables & KPI Slabs */
export function Sparkline({
  values,
  color = '#155e75',
  width = 88,
  height = 22
}: {
  values: number[];
  color?: string;
  width?: number;
  height?: number;
}) {
  if (!values.length) return null;
  const min = Math.min(...values);
  const max = Math.max(...values) || 1;
  const span = max - min || 1;
  const step = (width - 8) / Math.max(1, values.length - 1);
  const coords = values.map((v, i) => {
    const x = 4 + i * step;
    const y = height - 4 - ((v - min) / span) * (height - 8);
    return { x, y };
  });
  const pts = coords.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
  const last = coords[coords.length - 1];
  return (
    <svg viewBox={`0 0 ${width} ${height}`} width={width} height={height} className="inline-block align-middle">
      <polyline fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" points={pts} />
      <circle cx={last.x} cy={last.y} r="2.5" fill={color} />
    </svg>
  );
}

/** Agentic HITL Action Approval Gate (Soft Blush -> Soft Aqua on sign-off) */
export function HitlApprovalGate({
  title,
  risk = 'High impact',
  rationale,
  onApprove,
  onReject
}: {
  title: string;
  risk?: string;
  rationale: string;
  onApprove?: () => void;
  onReject?: () => void;
}) {
  const [status, setStatus] = useState<'pending' | 'approved' | 'rejected'>('pending');
  const tone: SlabTone = status === 'approved' ? 'aqua' : 'blush';
  return (
    <Slab tone={tone} className="p-5 space-y-3.5 transition-colors">
      <div className="flex items-start justify-between gap-3 pb-2.5 border-b border-[#0f172a]/[0.08]">
        <div>
          <div className="text-xs font-medium opacity-80">
            {status === 'approved' ? 'Approved & executed' : status === 'rejected' ? 'Blocked by reviewer' : 'Human approval required'}
          </div>
          <div className="font-semibold text-base text-[#0f172a]">{title}</div>
        </div>
        <span className="rounded-full bg-[#ff7eb6] px-2.5 py-0.5 text-xs font-medium text-[#0f172a]">
          {status === 'approved' ? 'Signed ✓' : risk}
        </span>
      </div>
      <p className="text-xs leading-relaxed text-[#0f172a]/85">{rationale}</p>
      {status === 'pending' && (
        <div className="flex justify-end gap-2 pt-2 border-t border-[#0f172a]/[0.08]">
          <PillButton variant="blush" onClick={() => { setStatus('rejected'); onReject?.(); }}>Reject</PillButton>
          <PillButton variant="primary" onClick={() => { setStatus('approved'); onApprove?.(); }}>Approve &amp; run ✓</PillButton>
        </div>
      )}
    </Slab>
  );
}

/** Zoomable Semantic Card (Glance / Brief / Audit 3-stop detail scrubber) */
export function ZoomableCard({
  title,
  glance,
  brief,
  audit
}: {
  title: string;
  glance: React.ReactNode;
  brief: React.ReactNode;
  audit: React.ReactNode;
}) {
  const [level, setLevel] = useState<'glance' | 'brief' | 'audit'>('brief');
  return (
    <Slab tone="slate" className="p-4 space-y-3">
      <div className="flex items-center justify-between gap-2 pb-2 border-b border-[#0f172a]/[0.08]">
        <span className="text-sm font-semibold">{title}</span>
        <div className="inline-flex rounded-full bg-white p-0.5 border border-[#cbd5e1] text-[11px]">
          {(['glance', 'brief', 'audit'] as const).map((lvl) => (
            <button
              key={lvl}
              type="button"
              onClick={() => setLevel(lvl)}
              className={`rounded-full px-2.5 py-0.5 font-medium capitalize cursor-pointer ${
                level === lvl ? 'bg-[#0f172a] text-[#34d5d0]' : 'text-[#475569]'
              }`}
            >
              {lvl}
            </button>
          ))}
        </div>
      </div>
      <div className="rounded-[6px] bg-white p-3.5 text-xs">
        {level === 'glance' ? glance : level === 'brief' ? brief : audit}
      </div>
    </Slab>
  );
}
