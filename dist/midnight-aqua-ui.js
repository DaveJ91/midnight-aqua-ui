/**
 * MidnightAquaUI v1.0.0 — Zero-dependency interactive runtime helpers
 * Works as ES Module (`import { toast, snackbar } from 'midnight-aqua-ui'`)
 * or via `<script type="module">` in any static HTML page.
 */

let snackTimer = null;

function ensureToastStack() {
  let stack = document.getElementById('ma-toast-stack');
  if (!stack) {
    stack = document.createElement('div');
    stack.id = 'ma-toast-stack';
    stack.className = 'ma-toast-stack';
    document.body.appendChild(stack);
  }
  return stack;
}

export function toast({ type = 'info', title = 'Notice', description = '', duration = 4200 } = {}) {
  const stack = ensureToastStack();
  if (stack.children.length >= 3) stack.firstElementChild.remove();

  const tones = {
    success: { bg: '#e2f4f3', ink: '#0f172a', sub: '#155e75', dot: '#155e75' },
    info:    { bg: '#0f172a', ink: '#ffffff', sub: '#cbd5e1', dot: '#34d5d0' },
    warning: { bg: '#fcebf3', ink: '#6b123b', sub: '#6b123b', dot: '#ff7eb6' }
  };
  const t = tones[type] || tones.info;

  const el = document.createElement('div');
  el.style.cssText = `pointer-events:auto;border-radius:6px;background:${t.bg};color:${t.ink};padding:12px;border:1px solid rgba(15,23,42,0.1);font-size:12px;display:flex;justify-content:space-between;gap:10px;align-items:flex-start;`;
  el.innerHTML = `
    <div style="display:flex;gap:8px;align-items:flex-start;min-width:0;">
      <span style="width:8px;height:8px;border-radius:999px;background:${t.dot};margin-top:5px;flex-shrink:0;"></span>
      <div style="min-width:0;">
        <div style="font-weight:600;">${title}</div>
        ${description ? `<div style="font-size:11px;color:${t.sub};margin-top:2px;">${description}</div>` : ''}
      </div>
    </div>
    <button aria-label="Dismiss" style="background:none;border:none;color:inherit;opacity:0.65;cursor:pointer;font-size:12px;">✕</button>
  `;
  el.querySelector('button').onclick = () => el.remove();
  stack.appendChild(el);
  setTimeout(() => { if (el.parentElement) el.remove(); }, duration);
  return el;
}

export function snackbar(message, { actionLabel = 'Dismiss', onAction = null, duration = 3200 } = {}) {
  let sb = document.getElementById('ma-snackbar');
  if (!sb) {
    sb = document.createElement('div');
    sb.id = 'ma-snackbar';
    sb.className = 'ma-snackbar';
    sb.innerHTML = `<span id="ma-snackbar-msg"></span><button id="ma-snackbar-act" style="background:none;border:none;color:#34d5d0;font-weight:500;cursor:pointer;font-size:12px;"></button>`;
    document.body.appendChild(sb);
  }
  sb.querySelector('#ma-snackbar-msg').textContent = message;
  const actBtn = sb.querySelector('#ma-snackbar-act');
  actBtn.textContent = actionLabel;
  actBtn.onclick = () => {
    sb.classList.remove('visible');
    if (typeof onAction === 'function') onAction();
  };
  sb.classList.add('visible');
  clearTimeout(snackTimer);
  snackTimer = setTimeout(() => sb.classList.remove('visible'), duration);
}

export function toggleSwitch(el) {
  const next = el.getAttribute('aria-checked') !== 'true';
  el.setAttribute('aria-checked', String(next));
  return next;
}

export function toggleChip(el) {
  const next = el.dataset.active !== 'true';
  el.dataset.active = String(next);
  return next;
}

export function openOverlay(id) {
  const el = document.getElementById(id);
  if (el) el.classList.add('open');
}

export function closeOverlay(id) {
  const el = document.getElementById(id);
  if (el) el.classList.remove('open');
}

export async function copyToken(value, label = 'Copied to clipboard') {
  try {
    await navigator.clipboard.writeText(value);
  } catch {
    /* ignore clipboard permission issues */
  }
  snackbar(label);
}

if (typeof window !== 'undefined') {
  window.MidnightAquaUI = { toast, snackbar, toggleSwitch, toggleChip, openOverlay, closeOverlay, copyToken };
}
