import React, { useState, useMemo, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { allIconsArray, categories, filterTabs } from './data/icons';

// ─── SVG Generation ──────────────────────────────────────────────────────────
function generateSVGString(icon, config) {
  const p = config.padding;
  const s = config.size;
  const inner = s - p * 2;
  const bg = config.bgColor !== 'transparent'
    ? `<rect width="${s}" height="${s}" fill="${config.bgColor}" rx="${config.bgRadius}" ry="${config.bgRadius}"/>`
    : '';
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${s}" height="${s}" viewBox="0 0 ${s} ${s}">
  ${bg}
  <svg x="${p}" y="${p}" width="${inner}" height="${inner}" viewBox="0 0 24 24"
    fill="${config.fillColor}" stroke="${config.strokeColor}"
    stroke-width="${config.strokeWidth}"
    stroke-linecap="${config.strokeLinecap}"
    stroke-linejoin="${config.strokeLinejoin}">
    ${icon.content}
  </svg>
</svg>`;
}

function svgToJSX(svgString) {
  return svgString
    .replace(/stroke-width=/g, 'strokeWidth=')
    .replace(/stroke-linecap=/g, 'strokeLinecap=')
    .replace(/stroke-linejoin=/g, 'strokeLinejoin=')
    .replace(/fill-rule=/g, 'fillRule=')
    .replace(/clip-rule=/g, 'clipRule=')
    .replace(/class=/g, 'className=');
}

const DEFAULT_CONFIG = {
  size: 48,
  strokeWidth: 2,
  strokeColor: '#E8E3D8',
  fillColor: 'transparent',
  bgColor: 'transparent',
  bgRadius: 0,
  padding: 0,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
};

// ─── Toast ───────────────────────────────────────────────────────────────────
function Toast({ message, visible }) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.95 }}
          transition={{ type: 'spring', stiffness: 500, damping: 30 }}
          className="fixed bottom-8 left-1/2 -translate-x-1/2 z-[200] flex items-center gap-3 px-6 py-3 rounded-full shadow-2xl font-sans font-medium text-sm whitespace-nowrap"
          style={{ background: 'var(--color-surface)', color: 'var(--color-text)', border: '1px solid var(--color-border)' }}
        >
          <div className="flex items-center justify-center w-5 h-5 rounded-full bg-green-500/20 text-green-400">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="20 6 9 17 4 12" />
            </svg>
          </div>
          <span>{message}</span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// ─── Navbar ───────────────────────────────────────────────────────────────────
function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 h-16" style={{ background: 'var(--color-surface)', borderBottom: '1px solid var(--color-border)' }}>
      <div className="max-w-7xl mx-auto h-full flex items-center justify-between px-4 md:px-8">
        {/* Logo */}
        <a href="/" className="flex items-center gap-3 shrink-0">
          <div className="w-8 h-8 rounded-xl flex items-center justify-center text-white shadow-md" style={{ background: 'var(--color-primary)' }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
            </svg>
          </div>
          <span className="text-xl font-display font-bold tracking-tight" style={{ color: 'var(--color-text)' }}>
            new<span style={{ color: 'var(--color-primary)' }}>icons</span>
          </span>
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium" style={{ color: 'var(--color-text-muted)' }}>
          <a href="#" className="hover:opacity-100 transition-opacity" style={{ color: 'var(--color-text-muted)' }}>Documentation</a>
          <a href="#" className="hover:opacity-100 transition-opacity" style={{ color: 'var(--color-text-muted)' }}>Components</a>
          <a href="#" className="hover:opacity-100 transition-opacity" style={{ color: 'var(--color-text-muted)' }}>License</a>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-3">
          <a
            href="https://newvebsite.vercel.app"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold transition-all hover:scale-105 active:scale-95"
            style={{ background: 'var(--color-text)', color: 'var(--color-bg)' }}
          >
            Powered by newvebsite
          </a>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileOpen(o => !o)}
            className="flex md:hidden items-center justify-center w-10 h-10 rounded-xl transition-all"
            style={{ background: 'var(--color-surface)', color: 'var(--color-text)' }}
            aria-label="Toggle menu"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              {mobileOpen ? (
                <><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></>
              ) : (
                <><line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="18" x2="21" y2="18" /></>
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="absolute top-16 left-0 right-0 md:hidden flex flex-col gap-1 p-4 shadow-xl"
            style={{ background: 'var(--color-surface)', borderBottom: '1px solid var(--color-border)' }}
          >
            {['Documentation', 'Components', 'License'].map(link => (
              <a key={link} href="#" className="px-4 py-3 rounded-xl text-sm font-medium transition-all hover:bg-black/5"
                style={{ color: 'var(--color-text)' }} onClick={() => setMobileOpen(false)}>
                {link}
              </a>
            ))}
            <a
              href="https://newvebsite.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-semibold"
              style={{ background: 'var(--color-text)', color: 'var(--color-bg)' }}
            >
              Powered by newvebsite
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

// ─── StylePicker (portal-positioned dropdown) ───────────────────────────────
function StylePicker({ value, onChange }) {
  const [open, setOpen] = useState(false);
  const [dropPos, setDropPos] = useState({ bottom: 0, right: 0 });
  const btnRef = useRef(null);
  const options = [
    { value: 'All', label: 'All Styles' },
    { value: 'line', label: 'Line' },
    { value: 'fill', label: 'Fill' },
    { value: 'duotone', label: 'Duotone' },
  ];
  const current = options.find(o => o.value === value);

  const handleOpen = () => {
    if (btnRef.current) {
      const rect = btnRef.current.getBoundingClientRect();
      // Open ABOVE the button — use distance from viewport bottom
      setDropPos({
        bottom: window.innerHeight - rect.top + 8,
        right: window.innerWidth - rect.right,
      });
    }
    setOpen(o => !o);
  };

  // Close dropdown when user scrolls (prevents visual detachment)
  React.useEffect(() => {
    if (!open) return;
    const close = () => setOpen(false);
    window.addEventListener('scroll', close, { passive: true });
    return () => window.removeEventListener('scroll', close);
  }, [open]);

  return (
    <div className="relative shrink-0">
      <button
        ref={btnRef}
        onClick={handleOpen}
        className="flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-bold transition-all"
        style={{ background: 'var(--color-surface)', color: 'var(--color-text)', border: '1px solid var(--color-border)' }}
      >
        <span>{current?.label}</span>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"
          className={`transition-transform duration-200 ${open ? 'rotate-180' : ''}`}>
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </button>
      <AnimatePresence>
        {open && (
          <>
            {/* Full-page backdrop – sits above everything */}
            <div
              className="fixed inset-0 z-[140]"
              onClick={() => setOpen(false)}
            />
            {/* Dropdown renders at fixed position so no parent clips it */}
            <motion.div
              initial={{ opacity: 0, y: 6, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 6, scale: 0.96 }}
              transition={{ duration: 0.15 }}
              className="fixed z-[150] rounded-xl shadow-2xl overflow-hidden min-w-[140px]"
              style={{
                bottom: dropPos.bottom,
                right: dropPos.right,
                background: 'var(--color-surface)',
                border: '1px solid var(--color-border)',
              }}
            >
              {options.map(opt => (
                <button
                  key={opt.value}
                  onClick={() => { onChange(opt.value); setOpen(false); }}
                  className="flex items-center w-full px-4 py-3 text-sm font-medium text-left transition-all"
                  style={{
                    color: opt.value === value ? 'var(--color-primary)' : 'var(--color-text)',
                    fontWeight: opt.value === value ? '700' : '500',
                    background: opt.value === value ? 'rgba(227,79,38,0.06)' : 'transparent',
                  }}
                  onMouseEnter={e => { if (opt.value !== value) e.currentTarget.style.background = 'rgba(0,0,0,0.04)'; }}
                  onMouseLeave={e => { e.currentTarget.style.background = opt.value === value ? 'rgba(227,79,38,0.06)' : 'transparent'; }}
                >
                  {opt.label}
                  {opt.value === value && (
                    <svg className="ml-auto" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  )}
                </button>
              ))}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}

// ─── Hero ────────────────────────────────────────────────────────────────────
function Hero({ totalCount, searchQuery, onSearchChange, activeStyle, onStyleChange }) {
  return (
    // NOTE: no overflow-hidden — the StylePicker dropdown must escape this container
    <header className="pt-32 pb-16 px-4 relative bg-glow">
      <div className="absolute inset-0 bg-grid opacity-10 pointer-events-none" />
      <div className="max-w-4xl mx-auto text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
          className="flex flex-wrap justify-center gap-3 mb-8"
        >
          <span className="px-4 py-1.5 rounded-full text-xs font-bold tracking-wider uppercase flex items-center gap-2"
            style={{ background: 'rgba(var(--color-primary-rgb,227,79,38),0.1)', color: 'var(--color-primary)', border: '1px solid rgba(var(--color-primary-rgb,227,79,38),0.2)' }}>
            <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: 'var(--color-primary)' }} />
            Premium Icon Ecosystem
          </span>
          <span className="px-4 py-1.5 rounded-full text-xs font-bold tracking-wider uppercase"
            style={{ background: 'var(--color-surface)', color: 'var(--color-text-muted)', border: '1px solid var(--color-border)' }}>
            {totalCount}+ SVG Symbols
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.1 }}
          className="text-4xl sm:text-5xl md:text-7xl font-display font-black tracking-tight mb-6 leading-[1.1]"
          style={{ color: 'var(--color-text)' }}
        >
          Crafting <span style={{ color: 'var(--color-primary)' }}>Consistency</span>
          <br className="hidden sm:block" /> for Modern Creators
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.2 }}
          className="text-base sm:text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed"
          style={{ color: 'var(--color-text-muted)' }}
        >
          High-performance, pixel-perfect icons designed to scale. Custom build production-ready SVG assets in seconds.
        </motion.p>

        {/* Search Bar */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5, delay: 0.3 }}
          className="max-w-3xl mx-auto"
        >
          <div className="relative flex items-center gap-3 p-2 rounded-2xl shadow-xl transition-all"
            style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border)' }}>
            <div className="pl-3" style={{ color: 'var(--color-text-muted)' }}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={e => onSearchChange(e.target.value)}
              placeholder={`Search ${totalCount}+ icons...`}
              className="flex-1 min-w-0 bg-transparent border-none text-base sm:text-lg focus:outline-none py-2"
              style={{ color: 'var(--color-text)' }}
            />
            {searchQuery && (
              <button
                onClick={() => onSearchChange('')}
                className="p-1.5 rounded-lg opacity-60 hover:opacity-100 transition-opacity"
                style={{ color: 'var(--color-text-muted)' }}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                  <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            )}
            <div className="h-8 w-px shrink-0" style={{ background: 'var(--color-border)' }} />
            <StylePicker value={activeStyle} onChange={onStyleChange} />
          </div>
        </motion.div>
      </div>
    </header>
  );
}

// ─── FilterBar ────────────────────────────────────────────────────────────────
function FilterBar({ activeCategory, onCategoryChange }) {
  const scrollRef = useRef(null);

  return (
    <div className="sticky top-16 z-40" style={{ background: 'var(--color-surface)', borderBottom: '1px solid var(--color-border)' }}>
      <div className="max-w-7xl mx-auto px-4 md:px-8 relative">
        {/* Fade gradient right */}
        <div className="absolute right-4 md:right-8 top-0 bottom-0 w-16 pointer-events-none z-10"
          style={{ background: 'linear-gradient(to right, transparent, var(--color-surface))' }} />
        <ul ref={scrollRef} className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-3">
          {filterTabs.map(tab => (
            <li key={tab} className="shrink-0">
              <button
                onClick={() => onCategoryChange(tab)}
                className="relative whitespace-nowrap px-4 py-2 rounded-xl text-sm font-bold transition-all"
                style={activeCategory === tab
                  ? { color: '#fff' }
                  : { color: 'var(--color-text-muted)' }
                }
              >
                {activeCategory === tab && (
                  <motion.div
                    layoutId="activeFilterTab"
                    className="absolute inset-0 rounded-xl z-0"
                    style={{ background: 'var(--color-primary)', boxShadow: '0 4px 12px rgba(227,79,38,0.3)' }}
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{tab}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

// ─── IconCard ─────────────────────────────────────────────────────────────────
const IconCard = React.memo(function IconCard({ icon, isFav, onOpen, onQuickCopy }) {
  return (
    <motion.div
      layout="position"
      initial={{ opacity: 0, scale: 0.88 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ y: -6, scale: 1.03 }}
      transition={{ type: 'spring', stiffness: 400, damping: 25 }}
      className="group relative flex flex-col items-center justify-center p-5 rounded-2xl cursor-pointer transition-all"
      style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border)' }}
      onClick={() => onOpen(icon.id)}
    >
      {isFav && (
        <div className="absolute top-2.5 left-2.5 text-yellow-500">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
          </svg>
        </div>
      )}

      {/* Hover actions */}
      <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity flex gap-1.5 z-10">
        <button
          aria-label="Customize icon"
          title="Customize"
          className="px-2.5 py-1 rounded-lg text-[10px] font-black uppercase tracking-wider text-white transition-all hover:scale-105"
          style={{ background: 'var(--color-primary)' }}
          onClick={e => { e.stopPropagation(); onOpen(icon.id); }}
        >
          Edit
        </button>
        <button
          aria-label="Copy SVG"
          title="Copy SVG"
          className="p-1.5 rounded-lg text-white transition-all hover:scale-105"
          style={{ background: 'var(--color-primary)' }}
          onClick={e => { e.stopPropagation(); onQuickCopy(icon.id); }}
        >
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <rect x="9" y="9" width="13" height="13" rx="2" /><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
          </svg>
        </button>
      </div>

      {/* Icon Preview */}
      <div className="h-14 w-14 flex items-center justify-center mb-2.5">
        <svg
          width="36" height="36" viewBox="0 0 24 24"
          fill="none" stroke="currentColor" strokeWidth="1.5"
          strokeLinecap="round" strokeLinejoin="round"
          className="transition-colors"
          style={{ color: 'var(--color-text-muted)' }}
          dangerouslySetInnerHTML={{ __html: icon.content }}
        />
      </div>
      <span className="text-[11px] font-bold uppercase tracking-wider truncate w-full text-center transition-colors leading-tight"
        style={{ color: 'var(--color-text-muted)' }}>
        {icon.name}
      </span>
    </motion.div>
  );
});

// ─── Customize Modal (Centered Vertical) ─────────────────────────────────────
function CustomizeModal({ icon, config, onConfigChange, onClose, isFav, onToggleFav, onCopy, onCopyJsx, onDlSvg, onDlPng, onReset }) {
  if (!icon) return null;

  const set = (key, val) => onConfigChange({ ...config, [key]: val });
  const previewSVG = generateSVGString(icon, config);

  const SliderRow = ({ label, configKey, min, max, step = 1 }) => (
    <div>
      <div className="flex justify-between items-center mb-2">
        <label className="text-xs font-black uppercase tracking-widest" style={{ color: 'var(--color-text-muted)' }}>{label}</label>
        <span className="text-xs font-mono px-2 py-0.5 rounded-lg" style={{ color: 'var(--color-primary)', background: 'var(--color-surface)' }}>
          {config[configKey]}{configKey !== 'strokeWidth' ? 'px' : ''}
        </span>
      </div>
      <input
        type="range" min={min} max={max} step={step}
        value={config[configKey]}
        onChange={e => set(configKey, step < 1 ? parseFloat(e.target.value) : parseInt(e.target.value))}
        className="w-full accent-[color:var(--color-primary)]"
      />
    </div>
  );

  const ColorRow = ({ label, configKey, allowNone }) => (
    <div className="flex items-center justify-between p-3 rounded-xl" style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border)' }}>
      <div className="flex items-center gap-3">
        <div className="w-7 h-7 rounded-lg border" style={{ backgroundColor: config[configKey] === 'transparent' ? 'transparent' : config[configKey], borderColor: 'var(--color-border)', backgroundImage: config[configKey] === 'transparent' ? 'repeating-conic-gradient(#888 0% 25%, transparent 0% 50%) 0 0 / 8px 8px' : 'none' }} />
        <div>
          <p className="text-xs font-black uppercase tracking-widest" style={{ color: 'var(--color-text)' }}>{label}</p>
          {allowNone && (
            <label className="flex items-center gap-1.5 mt-1 cursor-pointer">
              <input type="checkbox" checked={config[configKey] === 'transparent'}
                onChange={e => set(configKey, e.target.checked ? 'transparent' : '#3b82f6')}
                className="rounded accent-[color:var(--color-primary)] scale-90" />
              <span className="text-[10px] font-bold uppercase" style={{ color: 'var(--color-primary)' }}>None</span>
            </label>
          )}
        </div>
      </div>
      <input
        type="color"
        value={config[configKey] === 'transparent' ? '#3b82f6' : config[configKey]}
        disabled={config[configKey] === 'transparent'}
        onChange={e => set(configKey, e.target.value)}
        className="cursor-pointer disabled:opacity-30"
        style={{ width: 32, height: 32, borderRadius: '50%', border: 'none', padding: 0, background: 'none' }}
      />
    </div>
  );

  const SelectRow = ({ label, configKey, options }) => (
    <div>
      <label className="block text-xs font-black uppercase tracking-widest mb-2" style={{ color: 'var(--color-text-muted)' }}>{label}</label>
      <select
        value={config[configKey]}
        onChange={e => set(configKey, e.target.value)}
        className="w-full p-2.5 rounded-xl text-sm font-bold focus:outline-none transition-all"
        style={{ background: 'var(--color-surface)', color: 'var(--color-text)', border: '1px solid var(--color-border)' }}
      >
        {options.map(o => <option key={o} value={o}>{o.charAt(0).toUpperCase() + o.slice(1)}</option>)}
      </select>
    </div>
  );

  return (
    <AnimatePresence>
      {icon && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100]"
            style={{ background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)' }}
            onClick={onClose}
          />

          {/* Modal — centered, vertical */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 20 }}
            transition={{ type: 'spring', stiffness: 350, damping: 30 }}
            className="fixed inset-0 z-[110] flex items-center justify-center p-4"
            onClick={onClose}
          >
            <div
              className="w-full max-w-2xl max-h-[92vh] rounded-3xl shadow-2xl flex flex-col overflow-hidden"
              style={{ background: 'var(--color-bg)', border: '1px solid var(--color-border)' }}
              onClick={e => e.stopPropagation()}
            >
              {/* Header */}
              <div className="flex items-center justify-between px-6 py-5 shrink-0" style={{ borderBottom: '1px solid var(--color-border)' }}>
                <div>
                  <p className="text-[10px] font-black uppercase tracking-widest mb-0.5" style={{ color: 'var(--color-primary)' }}>Icon Customizer</p>
                  <h2 className="text-xl font-display font-black truncate" style={{ color: 'var(--color-text)' }}>{icon.name}</h2>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={onToggleFav}
                    className="p-2.5 rounded-xl transition-all"
                    style={{ background: isFav ? 'rgba(234,179,8,0.1)' : 'var(--color-surface)', border: '1px solid var(--color-border)', color: isFav ? '#eab308' : 'var(--color-text-muted)' }}
                    title="Favorite"
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill={isFav ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2.5">
                      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                    </svg>
                  </button>
                  <button
                    onClick={onClose}
                    className="p-2.5 rounded-xl transition-all hover:bg-red-500 hover:text-white hover:border-red-500"
                    style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border)', color: 'var(--color-text-muted)' }}
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                      <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
                    </svg>
                  </button>
                </div>
              </div>

              {/* Body — scrollable */}
              <div className="flex-1 overflow-y-auto no-scrollbar">
                {/* Preview */}
                <div className="flex items-center justify-center py-10 bg-dots relative" style={{ borderBottom: '1px solid var(--color-border)' }}>
                  <motion.div
                    key={JSON.stringify(config)}
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: 'spring', stiffness: 400, damping: 25 }}
                    className="p-6 rounded-2xl shadow-xl"
                    style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border)' }}
                    dangerouslySetInnerHTML={{ __html: previewSVG }}
                  />
                </div>

                {/* Controls */}
                <div className="p-6 space-y-6">
                  {/* Size & Stroke */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <SliderRow label="Size" configKey="size" min={16} max={256} />
                    <SliderRow label="Stroke Width" configKey="strokeWidth" min={0.5} max={5} step={0.5} />
                  </div>

                  {/* Colors */}
                  <div className="space-y-3">
                    <p className="text-xs font-black uppercase tracking-widest" style={{ color: 'var(--color-text-muted)' }}>Colors</p>
                    <ColorRow label="Stroke Color" configKey="strokeColor" />
                    <ColorRow label="Fill Color" configKey="fillColor" allowNone />
                    <ColorRow label="Background" configKey="bgColor" allowNone />
                  </div>

                  {/* Stroke Style */}
                  <div className="grid grid-cols-2 gap-4">
                    <SelectRow label="Linecap" configKey="strokeLinecap" options={['butt', 'round', 'square']} />
                    <SelectRow label="Linejoin" configKey="strokeLinejoin" options={['miter', 'round', 'bevel']} />
                  </div>

                  {/* Padding & Radius (only when background) */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <SliderRow label="Padding" configKey="padding" min={0} max={64} />
                    <SliderRow label="BG Radius" configKey="bgRadius" min={0} max={128} />
                  </div>
                </div>
              </div>

              {/* Footer Actions */}
              <div className="shrink-0 p-6 space-y-3" style={{ borderTop: '1px solid var(--color-border)', background: 'var(--color-surface)' }}>
                <div className="grid grid-cols-2 gap-3">
                  <button onClick={onCopy}
                    className="flex items-center justify-center gap-2 py-3 rounded-2xl text-sm font-black text-white transition-all hover:scale-[1.02] active:scale-95 shadow-lg"
                    style={{ background: 'var(--color-primary)' }}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <rect x="9" y="9" width="13" height="13" rx="2" /><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                    </svg>
                    Copy SVG
                  </button>
                  <button onClick={onCopyJsx}
                    className="flex items-center justify-center gap-2 py-3 rounded-2xl text-sm font-black transition-all hover:scale-[1.02] active:scale-95"
                    style={{ background: 'var(--color-text)', color: 'var(--color-bg)' }}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                      <polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" />
                    </svg>
                    Copy JSX
                  </button>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <button onClick={onDlSvg}
                    className="flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-bold transition-all hover:scale-[1.01]"
                    style={{ background: 'var(--color-surface)', color: 'var(--color-text)', border: '1px solid var(--color-border)' }}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" y1="15" x2="12" y2="3" />
                    </svg>
                    Download SVG
                  </button>
                  <button onClick={onDlPng}
                    className="flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-bold transition-all hover:scale-[1.01]"
                    style={{ background: 'var(--color-surface)', color: 'var(--color-text)', border: '1px solid var(--color-border)' }}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                      <rect x="3" y="3" width="18" height="18" rx="2" /><circle cx="8.5" cy="8.5" r="1.5" /><polyline points="21 15 16 10 5 21" />
                    </svg>
                    Download PNG
                  </button>
                </div>
                <button onClick={onReset}
                  className="w-full text-xs font-black uppercase tracking-widest py-2 transition-opacity opacity-60 hover:opacity-100"
                  style={{ color: 'var(--color-text-muted)' }}>
                  ↺ Reset to defaults
                </button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

// ─── Main App ─────────────────────────────────────────────────────────────────
export default function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [activeStyle, setActiveStyle] = useState('All');
  const [favoritesArr, setFavoritesArr] = useState(() => JSON.parse(localStorage.getItem('isp_favorites') || '[]'));
  const favoritesSet = useMemo(() => new Set(favoritesArr), [favoritesArr]);
  const [recent, setRecent] = useState(() => JSON.parse(localStorage.getItem('isp_recent') || '[]'));
  const [activeIconId, setActiveIconId] = useState(null);
  const [config, setConfig] = useState({ ...DEFAULT_CONFIG });
  const [toast, setToast] = useState({ message: '', visible: false });
  const [expandedCats, setExpandedCats] = useState({});
  const searchTimeoutRef = useRef(null);
  const [debouncedQuery, setDebouncedQuery] = useState('');

  const handleSearch = useCallback((val) => {
    setSearchQuery(val);
    if (searchTimeoutRef.current) clearTimeout(searchTimeoutRef.current);
    searchTimeoutRef.current = setTimeout(() => setDebouncedQuery(val), 250);
  }, []);

  // Filtered icons
  const filteredIcons = useMemo(() => {
    let out = allIconsArray;
    if (debouncedQuery) {
      const q = debouncedQuery.toLowerCase();
      out = out.filter(i => i.name.toLowerCase().includes(q) || i.category.toLowerCase().includes(q));
    }
    if (activeStyle !== 'All') out = out.filter(i => i.style === activeStyle);
    return out;
  }, [debouncedQuery, activeStyle]);

  // Grouped by category
  const groupedIcons = useMemo(() => {
    let cats;
    if (activeCategory === 'All') cats = categories;
    else if (activeCategory === 'Favorites') cats = ['Favorites'];
    else if (activeCategory === 'Recent') cats = ['Recent'];
    else cats = [activeCategory];

    return cats.flatMap(cat => {
      let icons;
      if (cat === 'Favorites') {
        icons = filteredIcons.filter(i => favoritesSet.has(i.id));
      } else if (cat === 'Recent') {
        const r = recent.map(id => allIconsArray.find(i => i.id === id)).filter(Boolean);
        icons = debouncedQuery
          ? r.filter(i => i.name.toLowerCase().includes(debouncedQuery.toLowerCase()) || i.category.toLowerCase().includes(debouncedQuery.toLowerCase()))
          : r;
        if (activeStyle !== 'All') icons = icons.filter(i => i.style === activeStyle);
      } else {
        icons = filteredIcons.filter(i => i.category === cat);
      }
      return icons.length ? [{ category: cat, icons }] : [];
    });
  }, [filteredIcons, activeCategory, favoritesSet, recent, debouncedQuery, activeStyle]);

  const activeIcon = useMemo(() => activeIconId ? allIconsArray.find(i => i.id === activeIconId) : null, [activeIconId]);

  const showToast = useCallback((msg) => {
    setToast({ message: msg, visible: true });
    setTimeout(() => setToast(t => ({ ...t, visible: false })), 2500);
  }, []);

  const addToRecent = useCallback((id) => {
    setRecent(prev => {
      const next = [id, ...prev.filter(x => x !== id)].slice(0, 50);
      localStorage.setItem('isp_recent', JSON.stringify(next));
      return next;
    });
  }, []);

  const toggleFavorite = useCallback(() => {
    if (!activeIconId) return;
    setFavoritesArr(prev => {
      const next = prev.includes(activeIconId) ? prev.filter(x => x !== activeIconId) : [...prev, activeIconId];
      localStorage.setItem('isp_favorites', JSON.stringify(next));
      showToast(prev.includes(activeIconId) ? 'Removed from favorites' : 'Added to favorites ⭐');
      return next;
    });
  }, [activeIconId, showToast]);

  const quickCopy = useCallback((iconId) => {
    const icon = allIconsArray.find(i => i.id === iconId);
    if (!icon) return;
    const svg = generateSVGString(icon, { ...DEFAULT_CONFIG });
    navigator.clipboard.writeText(svg).then(() => {
      showToast('SVG copied!');
      addToRecent(iconId);
    }).catch(() => showToast('Copy failed — try again'));
  }, [showToast, addToRecent]);

  const copySVG = useCallback(() => {
    if (!activeIcon) return;
    const svg = generateSVGString(activeIcon, config);
    navigator.clipboard.writeText(svg).then(() => {
      showToast('SVG copied!');
      addToRecent(activeIcon.id);
    }).catch(() => showToast('Copy failed'));
  }, [activeIcon, config, showToast, addToRecent]);

  const copyJSX = useCallback(() => {
    if (!activeIcon) return;
    const svg = generateSVGString(activeIcon, config);
    navigator.clipboard.writeText(svgToJSX(svg)).then(() => {
      showToast('JSX copied!');
      addToRecent(activeIcon.id);
    }).catch(() => showToast('Copy failed'));
  }, [activeIcon, config, showToast, addToRecent]);

  const downloadSVG = useCallback(() => {
    if (!activeIcon) return;
    const blob = new Blob([generateSVGString(activeIcon, config)], { type: 'image/svg+xml' });
    const a = Object.assign(document.createElement('a'), { href: URL.createObjectURL(blob), download: `${activeIcon.name}.svg` });
    document.body.appendChild(a); a.click(); document.body.removeChild(a);
    showToast('SVG downloaded!');
    addToRecent(activeIcon.id);
  }, [activeIcon, config, showToast, addToRecent]);

  const downloadPNG = useCallback(() => {
    if (!activeIcon) return;
    const svg = generateSVGString(activeIcon, config);
    const s = config.size;
    const canvas = Object.assign(document.createElement('canvas'), { width: s, height: s });
    const ctx = canvas.getContext('2d');
    const img = new Image();
    img.onload = () => {
      ctx.clearRect(0, 0, s, s);
      ctx.drawImage(img, 0, 0);
      const a = Object.assign(document.createElement('a'), { download: `${activeIcon.name}.png`, href: canvas.toDataURL('image/png') });
      document.body.appendChild(a); a.click(); document.body.removeChild(a);
      showToast('PNG downloaded!');
      addToRecent(activeIcon.id);
    };
    img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  }, [activeIcon, config, showToast, addToRecent]);

  const resetConfig = useCallback(() => setConfig({ ...DEFAULT_CONFIG }), []);

  const loadMore = useCallback((cat) => {
    setExpandedCats(prev => ({ ...prev, [cat]: (prev[cat] || 48) + 48 }));
  }, []);

  return (
    <>
      <Navbar />

      <Hero
        totalCount={allIconsArray.length}
        searchQuery={searchQuery}
        onSearchChange={handleSearch}
        activeStyle={activeStyle}
        onStyleChange={setActiveStyle}
      />

      <FilterBar activeCategory={activeCategory} onCategoryChange={cat => { setActiveCategory(cat); setExpandedCats({}); }} />

      <main className="max-w-7xl mx-auto px-4 md:px-8 py-16 min-h-screen">
        {groupedIcons.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center justify-center py-40"
            style={{ color: 'var(--color-text-muted)' }}
          >
            <div className="w-24 h-24 rounded-3xl flex items-center justify-center mb-6" style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border)' }}>
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" className="opacity-30">
                <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
            </div>
            <h3 className="text-2xl font-display font-black mb-2" style={{ color: 'var(--color-text)' }}>No icons found</h3>
            <p className="text-sm text-center max-w-sm opacity-60">Try a different search query or switch the category/style filter.</p>
            <button onClick={() => { handleSearch(''); setActiveCategory('All'); setActiveStyle('All'); }}
              className="mt-6 px-6 py-2.5 rounded-full text-sm font-bold text-white"
              style={{ background: 'var(--color-primary)' }}>
              Clear filters
            </button>
          </motion.div>
        ) : (
          <div className="space-y-20">
            {groupedIcons.map(group => {
              const shown = expandedCats[group.category] || 48;
              const hasMore = group.icons.length > shown;
              return (
                <section key={group.category}>
                  <div className="flex items-end gap-4 mb-8">
                    <h2 className="text-2xl sm:text-3xl font-display font-black" style={{ color: 'var(--color-text)' }}>{group.category}</h2>
                    <div className="flex-1 h-px mb-1.5" style={{ background: 'var(--color-border)' }} />
                    <span className="text-xs font-mono font-bold px-3 py-1 rounded-full shrink-0"
                      style={{ color: 'var(--color-primary)', background: 'rgba(227,79,38,0.08)', border: '1px solid rgba(227,79,38,0.15)' }}>
                      {group.icons.length}
                    </span>
                  </div>

                  <motion.div layout="position" className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 xl:grid-cols-10 gap-4">
                    <AnimatePresence mode="popLayout" initial={false}>
                      {group.icons.slice(0, shown).map(icon => (
                        <IconCard
                          key={icon.id}
                          icon={icon}
                          isFav={favoritesSet.has(icon.id)}
                          onOpen={setActiveIconId}
                          onQuickCopy={quickCopy}
                        />
                      ))}
                    </AnimatePresence>
                  </motion.div>

                  {hasMore && (
                    <div className="mt-10 text-center">
                      <button
                        onClick={() => loadMore(group.category)}
                        className="px-8 py-3 rounded-2xl text-sm font-bold transition-all hover:scale-[1.02]"
                        style={{ background: 'var(--color-surface)', color: 'var(--color-text)', border: '1px solid var(--color-border)' }}
                      >
                        Load {Math.min(48, group.icons.length - shown)} more in {group.category}
                      </button>
                    </div>
                  )}
                </section>
              );
            })}
          </div>
        )}
      </main>

      <CustomizeModal
        icon={activeIcon}
        config={config}
        onConfigChange={setConfig}
        onClose={() => setActiveIconId(null)}
        isFav={activeIcon ? favoritesSet.has(activeIcon.id) : false}
        onToggleFav={toggleFavorite}
        onCopy={copySVG}
        onCopyJsx={copyJSX}
        onDlSvg={downloadSVG}
        onDlPng={downloadPNG}
        onReset={resetConfig}
      />

      <Toast message={toast.message} visible={toast.visible} />
    </>
  );
}
