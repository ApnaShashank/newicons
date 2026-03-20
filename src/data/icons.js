// --- BASE ICONS DATA ---
const baseIconsData = [
    // Arrows
    { cat: 'Arrows', name: 'arrow-up', content: '<path d="M12 19V5M5 12l7-7 7 7"/>' },
    { cat: 'Arrows', name: 'arrow-down', content: '<path d="M12 5v14M19 12l-7 7-7-7"/>' },
    { cat: 'Arrows', name: 'arrow-left', content: '<path d="M19 12H5M12 19l-7-7 7-7"/>' },
    { cat: 'Arrows', name: 'arrow-right', content: '<path d="M5 12h14M12 5l7 7-7 7"/>' },
    { cat: 'Arrows', name: 'chevron-up', content: '<path d="M18 15l-6-6-6 6"/>' },
    { cat: 'Arrows', name: 'chevron-down', content: '<path d="M6 9l6 6 6-6"/>' },
    { cat: 'Arrows', name: 'chevron-left', content: '<path d="M15 18l-6-6 6-6"/>' },
    { cat: 'Arrows', name: 'chevron-right', content: '<path d="M9 18l6-6-6-6"/>' },
    { cat: 'Arrows', name: 'corner-down-right', content: '<polyline points="15 10 20 15 15 20"/><path d="M4 4v7a4 4 0 0 0 4 4h12"/>' },
    { cat: 'Arrows', name: 'corner-up-left', content: '<polyline points="9 14 4 9 9 4"/><path d="M20 20v-7a4 4 0 0 0-4-4H4"/>' },
    { cat: 'Arrows', name: 'arrow-up-left', content: '<path d="M17 17 7 7m0 10 10-10"/>' },
    { cat: 'Arrows', name: 'arrow-up-right', content: '<path d="M7 17 17 7m0 10-10-10"/>' },
    { cat: 'Arrows', name: 'arrow-down-left', content: '<path d="M17 7 7 17m0-10 10 10"/>' },
    { cat: 'Arrows', name: 'arrow-down-right', content: '<path d="M7 7 17 17m0-10-10 10"/>' },
    { cat: 'Arrows', name: 'repeat', content: '<path d="m17 2 4 4-4 4M3 11v-1a4 4 0 0 1 4-4h12.5m0 0 4 4-4 4M3 13v1a4 4 0 0 0 4 4h12.5"/>' },
    { cat: 'Arrows', name: 'shuffle', content: '<path d="M16 3h5v5M4 20 21 3m0 7v-3a2 2 0 0 1 2-2h3m-5 5l5 5m-10 0h-4a2 2 0 0 1-2-2V9m4 5 5-5"/>' },
    { cat: 'Arrows', name: 'external-link', content: '<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14 21 3"/>' },
    { cat: 'Arrows', name: 'link', content: '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>' },

    // UI
    { cat: 'UI', name: 'menu', content: '<path d="M3 12h18M3 6h18M3 18h18"/>' },
    { cat: 'UI', name: 'x', content: '<path d="M18 6L6 18M6 6l12 12"/>' },
    { cat: 'UI', name: 'check', content: '<path d="M20 6L9 17l-5-5"/>' },
    { cat: 'UI', name: 'search', content: '<circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>' },
    { cat: 'UI', name: 'home', content: '<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zM9 22V12h6v10"/>' },
    { cat: 'UI', name: 'user', content: '<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z"/>' },
    { cat: 'UI', name: 'heart', content: '<path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>' },
    { cat: 'UI', name: 'star', content: '<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>' },
    { cat: 'UI', name: 'bell', content: '<path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 0 1-3.46 0"/>' },
    { cat: 'UI', name: 'settings', content: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/>' },
    { cat: 'UI', name: 'trash', content: '<polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><line x1="10" y1="11" x2="10" y2="17"/><line x1="14" y1="11" x2="14" y2="17"/>' },
    { cat: 'UI', name: 'edit', content: '<path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>' },
    { cat: 'UI', name: 'plus', content: '<path d="M12 5v14M5 12h14"/>' },
    { cat: 'UI', name: 'minus', content: '<path d="M5 12h14"/>' },
    { cat: 'UI', name: 'copy', content: '<rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>' },
    { cat: 'UI', name: 'download', content: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>' },
    { cat: 'UI', name: 'upload', content: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/>' },
    { cat: 'UI', name: 'save', content: '<path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/>' },
    { cat: 'UI', name: 'lock', content: '<rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>' },
    { cat: 'UI', name: 'unlock', content: '<rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 9.9-1"/>' },
    { cat: 'UI', name: 'eye', content: '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>' },
    { cat: 'UI', name: 'eye-off', content: '<path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/>' },
    { cat: 'UI', name: 'maximize', content: '<path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"/>' },
    { cat: 'UI', name: 'layers', content: '<polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/>' },
    { cat: 'UI', name: 'tag', content: '<path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/>' },
    { cat: 'UI', name: 'flag', content: '<path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" y1="22" x2="4" y2="15"/>' },

    // Communication
    { cat: 'Communication', name: 'message-square', content: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>' },
    { cat: 'Communication', name: 'message-circle', content: '<path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>' },
    { cat: 'Communication', name: 'phone', content: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>' },
    { cat: 'Communication', name: 'send', content: '<line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>' },
    { cat: 'Communication', name: 'mail', content: '<path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2zM22 6l-10 7L2 6"/>' },
    { cat: 'Communication', name: 'mic', content: '<path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="22"/>' },
    { cat: 'Communication', name: 'video', content: '<polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2" ry="2"/>' },
    { cat: 'Communication', name: 'wifi', content: '<path d="M5 12.55a11 11 0 0 1 14.08 0"/><path d="M1.42 9a16 16 0 0 1 21.16 0"/><path d="M8.53 16.11a6 6 0 0 1 6.95 0"/><line x1="12" y1="20" x2="12.01" y2="20"/>' },
    { cat: 'Communication', name: 'rss', content: '<path d="M4 11a9 9 0 0 1 9 9"/><path d="M4 4a16 16 0 0 1 16 16"/><circle cx="5" cy="19" r="1"/>' },
    { cat: 'Communication', name: 'zap', content: '<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>' },

    // Security
    { cat: 'Security', name: 'shield', content: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>' },
    { cat: 'Security', name: 'key', content: '<path d="M21 2l-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3m-3.5 3.5L19 4"/>' },

    // Navigation
    { cat: 'Navigation', name: 'map', content: '<polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6"/><line x1="8" y1="2" x2="8" y2="18"/><line x1="16" y1="6" x2="16" y2="22"/>' },
    { cat: 'Navigation', name: 'compass', content: '<circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/>' },
    { cat: 'Navigation', name: 'navigation', content: '<polygon points="3 11 22 2 13 21 11 13 3 11"/>' },
    { cat: 'Navigation', name: 'pin', content: '<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>' },
    { cat: 'Navigation', name: 'crosshair', content: '<circle cx="12" cy="12" r="10"/><line x1="22" y1="12" x2="18" y2="12"/><line x1="6" y1="12" x2="2" y2="12"/><line x1="12" y1="6" x2="12" y2="2"/><line x1="12" y1="22" x2="12" y2="18"/>' },

    // Charts
    { cat: 'Charts', name: 'pie-chart', content: '<path d="M21.21 15.89A10 10 0 1 1 8 2.83M22 12A10 10 0 0 0 12 2v10z"/>' },
    { cat: 'Charts', name: 'bar-chart', content: '<line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/>' },
    { cat: 'Charts', name: 'line-chart', content: '<polyline points="3 3 3 21 21 21"/><polyline points="3 15 9 9 13 13 21 5"/>' },
    { cat: 'Charts', name: 'trending-up', content: '<polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/>' },
    { cat: 'Charts', name: 'trending-down', content: '<polyline points="23 18 13.5 8.5 8.5 13.5 1 6"/><polyline points="17 18 23 18 23 12"/>' },

    // Emoji
    { cat: 'Emoji', name: 'smile', content: '<circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" y1="9" x2="9.01" y2="9"/><line x1="15" y1="9" x2="15.01" y2="9"/>' },
    { cat: 'Emoji', name: 'frown', content: '<circle cx="12" cy="12" r="10"/><path d="M16 16s-1.5-2-4-2-4 2-4 2"/><line x1="9" y1="9" x2="9.01" y2="9"/><line x1="15" y1="9" x2="15.01" y2="9"/>' },
    { cat: 'Emoji', name: 'thumbs-up', content: '<path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3"/>' },

    // Education
    { cat: 'Education', name: 'book', content: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>' },
    { cat: 'Education', name: 'book-open', content: '<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>' },
    { cat: 'Education', name: 'graduation-cap', content: '<path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>' },
    { cat: 'Education', name: 'clipboard', content: '<path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><rect x="8" y="2" width="8" height="4" rx="1" ry="1"/>' },

    // Medical
    { cat: 'Medical', name: 'cross-medical', content: '<path d="M10 2v8H2v4h8v8h4v-8h8v-4h-8V2h-4z"/>' },
    { cat: 'Medical', name: 'activity', content: '<polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>' },
    { cat: 'Medical', name: 'thermometer', content: '<path d="M14 14.76V3.5a2.5 2.5 0 0 0-5 0v11.26a4.5 4.5 0 1 0 5 0z"/>' },

    // Transport
    { cat: 'Transport', name: 'truck', content: '<rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/>' },
    { cat: 'Transport', name: 'plane', content: '<path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.2-1.1.7l-1.2 3.6 7.6 3.3-3.2 3.2-2.9-.8-1.2 1.2 3.5 1.8 1.8 3.5 1.2-1.2-.8-2.9 3.2-3.2 3.3 7.6 3.6-1.2c.5-.2.8-.6.7-1.1z"/>' },

    // Shapes
    { cat: 'Shapes', name: 'circle', content: '<circle cx="12" cy="12" r="10"/>' },
    { cat: 'Shapes', name: 'square', content: '<rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>' },
    { cat: 'Shapes', name: 'triangle', content: '<path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/>' },
    { cat: 'Shapes', name: 'hexagon', content: '<path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/>' },
    { cat: 'Shapes', name: 'octagon', content: '<polygon points="7.86 2 16.14 2 22 7.86 22 16.14 16.14 22 7.86 22 2 16.14 2 7.86 7.86 2"/>' },

    // Code
    { cat: 'Code', name: 'terminal', content: '<polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/>' },
    { cat: 'Code', name: 'code', content: '<polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>' },
    { cat: 'Code', name: 'database', content: '<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/>' },

    // Hardware
    { cat: 'Hardware', name: 'cpu', content: '<rect x="4" y="4" width="16" height="16" rx="2" ry="2"/><rect x="9" y="9" width="6" height="6"/><line x1="9" y1="1" x2="9" y2="4"/><line x1="15" y1="1" x2="15" y2="4"/><line x1="9" y1="20" x2="9" y2="23"/><line x1="15" y1="20" x2="15" y2="23"/><line x1="20" y1="9" x2="23" y2="9"/><line x1="20" y1="14" x2="23" y2="14"/><line x1="1" y1="9" x2="4" y2="9"/><line x1="1" y1="14" x2="4" y2="14"/>' },
    { cat: 'Hardware', name: 'hard-drive', content: '<line x1="22" y1="12" x2="2" y2="12"/><path d="M5.45 5.11L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/><line x1="6" y1="16" x2="6.01" y2="16"/><line x1="10" y1="16" x2="10.01" y2="16"/>' },
    { cat: 'Hardware', name: 'monitor', content: '<rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/>' },
    { cat: 'Hardware', name: 'laptop', content: '<rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><path d="M2 21h20"/>' },
    { cat: 'Hardware', name: 'smartphone', content: '<rect x="5" y="2" width="14" height="20" rx="2" ry="2"/><line x1="12" y1="18" x2="12.01" y2="18"/>' },

    // Food
    { cat: 'Food', name: 'coffee', content: '<path d="M18 8h1a4 4 0 0 1 0 8h-1"/><path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"/><line x1="6" y1="1" x2="6" y2="4"/><line x1="10" y1="1" x2="10" y2="4"/><line x1="14" y1="1" x2="14" y2="4"/>' },

    // Nature
    { cat: 'Nature', name: 'cloud', content: '<path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"/>' },
    { cat: 'Nature', name: 'sun', content: '<circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>' },
    { cat: 'Nature', name: 'moon', content: '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>' },
    { cat: 'Nature', name: 'droplet', content: '<path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/>' },

    // Buildings
    { cat: 'Buildings', name: 'home', content: '<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>' },
    { cat: 'Buildings', name: 'building', content: '<rect x="4" y="2" width="16" height="20" rx="2" ry="2"/><line x1="9" y1="22" x2="9" y2="2"/><line x1="15" y1="22" x2="15" y2="2"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="7" x2="20" y2="7"/><line x1="4" y1="17" x2="20" y2="17"/>' },

    // Files
    { cat: 'Files', name: 'file', content: '<path d="M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><polyline points="13 2 13 9 20 9"/>' },
    { cat: 'Files', name: 'folder', content: '<path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/>' },

    // Media
    { cat: 'Media', name: 'play', content: '<polygon points="5 3 19 12 5 21 5 3"/>' },
    { cat: 'Media', name: 'camera', content: '<path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/>' },

    // Business
    { cat: 'Business', name: 'dollar-sign', content: '<line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>' },
    { cat: 'Business', name: 'credit-card', content: '<rect x="1" y="4" width="22" height="16" rx="2" ry="2"/><line x1="1" y1="10" x2="23" y2="10"/>' },
    { cat: 'Business', name: 'briefcase', content: '<rect x="2" y="7" width="20" height="14" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>' },

    // E-commerce
    { cat: 'E-commerce', name: 'shopping-cart', content: '<circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>' },
    { cat: 'E-commerce', name: 'bag', content: '<path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/>' },

    // Sports
    { cat: 'Sports', name: 'target', content: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>' },
    { cat: 'Sports', name: 'award', content: '<circle cx="12" cy="8" r="7"/><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/>' },

    // Weather
    { cat: 'Weather', name: 'wind', content: '<path d="M9.59 4.59A2 2 0 1 1 11 8H2m10.59 11.41A2 2 0 1 0 14 16H2m15.73-8.27A2.5 2.5 0 1 1 19.5 12H2"/>' },
    { cat: 'Weather', name: 'snow', content: '<path d="M20 17.58A5 5 0 0 0 18 8h-1.26A8 8 0 1 0 4 16.25"/><path d="M8 16h.01M8 20h.01M12 18h.01M12 22h.01M16 16h.01M16 20h.01"/>' },

    // Science
    { cat: 'Science', name: 'atom', content: '<circle cx="12" cy="12" r="1"/><circle cx="12" cy="12" r="5"/><path d="M12 1v5M12 18v5M5 5l3 3M16 16l3 3M1 12h5M18 12h5"/>' },
    { cat: 'Science', name: 'beaker', content: '<path d="M4 19h16"/><path d="M7 4v10c0 1.66 2.36 3 5 3s5-1.34 5-3V4"/>' },

    // Time
    { cat: 'Time', name: 'clock', content: '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>' },
    { cat: 'Time', name: 'calendar', content: '<rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>' },
    { cat: 'Time', name: 'hourglass', content: '<path d="M5 2v3"/><path d="M19 2v3"/><path d="M5 20v-3"/><path d="M19 20v-3"/><path d="M5 5v14l7-7 7 7V5z"/>' },

    // Music
    { cat: 'Music', name: 'music', content: '<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>' },
    { cat: 'Music', name: 'headphones', content: '<path d="M3 11h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-5Zm0 0a9 9 0 0 1 18 0v5a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3"/>' },

    // Brand
    { cat: 'Brand', name: 'facebook', content: '<path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>' },
    { cat: 'Brand', name: 'twitter', content: '<path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"/>' },
    { cat: 'Brand', name: 'github', content: '<path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.52 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>' },
    { cat: 'Brand', name: 'linkedin', content: '<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/>' },

    // Gaming
    { cat: 'Gaming', name: 'gamepad', content: '<line x1="6" y1="12" x2="6" y2="12"/><line x1="10" y1="12" x2="10" y2="12"/><line x1="14" y1="12" x2="14" y2="12"/><line x1="18" y1="12" x2="18" y2="12"/><circle cx="12" cy="12" r="10"/>' },
    { cat: 'Gaming', name: 'dice', content: '<rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><circle cx="8.5" cy="8.5" r="1"/><circle cx="15.5" cy="8.5" r="1"/><circle cx="8.5" cy="15.5" r="1"/><circle cx="15.5" cy="15.5" r="1"/>' },
    { cat: 'Gaming', name: 'trophy', content: '<path d="M6 3h12"/><path d="M6 8h12"/><path d="M6 13h6"/><path d="M18 8V6a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v2"/><path d="M6 21v-3a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v3"/>' },

    // Web Application
    { cat: 'Web Application', name: 'info', content: '<circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/>' },
    { cat: 'Web Application', name: 'question', content: '<circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/>' },
    { cat: 'Web Application', name: 'warning', content: '<path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>' },
    { cat: 'Web Application', name: 'pencil', content: '<path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z"/>' },
    { cat: 'Web Application', name: 'paperclip', content: '<path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48"/>' },

    // Text Editor
    { cat: 'Text Editor', name: 'bold', content: '<path d="M6 4h8a4 4 0 0 1 4 4 4 4 0 0 1-4 4H6z"/><path d="M6 12h9a4 4 0 0 1 4 4 4 4 0 0 1-4 4H6z"/>' },
    { cat: 'Text Editor', name: 'italic', content: '<line x1="19" y1="4" x2="10" y2="4"/><line x1="14" y1="20" x2="5" y2="20"/><line x1="15" y1="4" x2="9" y2="20"/>' },
    { cat: 'Text Editor', name: 'underline', content: '<path d="M6 3v7a6 6 0 0 0 6 6 6 6 0 0 0 6-6V3"/><line x1="4" y1="21" x2="20" y2="21"/>' },
    { cat: 'Text Editor', name: 'align-left', content: '<line x1="17" y1="10" x2="3" y2="10"/><line x1="21" y1="6" x2="3" y2="6"/><line x1="21" y1="14" x2="3" y2="14"/><line x1="17" y1="18" x2="3" y2="18"/>' },

    // Form Control
    { cat: 'Form Control', name: 'checkbox', content: '<polyline points="9 11 12 14 22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>' },
    { cat: 'Form Control', name: 'radio', content: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="4"/>' },
    { cat: 'Form Control', name: 'toggle', content: '<rect x="1" y="5" width="22" height="14" rx="7" ry="7"/><circle cx="16" cy="12" r="3"/>' },

    // Video Player
    { cat: 'Video Player', name: 'play', content: '<polygon points="5 3 19 12 5 21 5 3"/>' },
    { cat: 'Video Player', name: 'pause', content: '<rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/>' },
    { cat: 'Video Player', name: 'stop', content: '<rect x="5" y="5" width="14" height="14" rx="2" ry="2"/>' },
    { cat: 'Video Player', name: 'volume', content: '<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/>' },
    { cat: 'Video Player', name: 'fullscreen', content: '<path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"/>' },

    // Layout
    { cat: 'Layout', name: 'grid', content: '<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/>' },

    // Health
    { cat: 'Health', name: 'first-aid', content: '<rect x="4" y="4" width="16" height="16" rx="2" ry="2"/><path d="M12 8v8"/><path d="M8 12h8"/>' },
    { cat: 'Health', name: 'pulse', content: '<path d="M2 12h4l3 4 4-8 3 8h4"/>' },

    // Art
    { cat: 'Art', name: 'photo', content: '<rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="M21 15l-5-5L5 21"/>' },

    // Animals
    { cat: 'Animals', name: 'dog', content: '<path d="M14 11.5a2 2 0 0 1 2 2v3a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1v-3a2 2 0 0 1 2-2h4z"/><path d="M16 9a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v1h10V9z"/><path d="M12 4a1 1 0 0 0-1 1v3h2V5a1 1 0 0 0-1-1z"/><circle cx="16" cy="6" r="1"/><circle cx="8" cy="6" r="1"/>' },
    { cat: 'Animals', name: 'cat', content: '<path d="M12 2C9 2 6 4 6 9c0 4 1.5 6.5 4 7v1h4v-1c2.5-.5 4-3 4-7 0-5-3-7-6-7z"/><path d="M10 10a2 2 0 1 0 4 0 2 2 0 0 0-4 0z"/><path d="M9 6h.01"/><path d="M15 6h.01"/>' },
    { cat: 'Animals', name: 'bird', content: '<path d="M16 7h.01"/><path d="M10 11h.01"/><path d="M14 14h.01"/><path d="M15 9c-1.5 1.5-3.5 2-5 0-1.5-2-2-5.5-1-8 1.5 2.5 4 4.5 6 5 1.5-1.5 2.5-3.5 2-5-1.5 1.5-4 3-6 2-1.5-1-2.5-2.5-2-4"/><path d="M3 21c3-3 6-3 9 0"/>' },
    { cat: 'Animals', name: 'fish', content: '<path d="M17 7c0-4-3-3-3-3-4 0-4 4-3 6 3 0 3 3 0 3-1.5-1-1.5-2.5 0-3 1.5 0 1.5 1.5 0 3-1.5 0-1.5 1.5 0 3 1.5 0 1.5 1.5 0 3-3-3-3-3-3-3z"/><circle cx="17" cy="7" r="1"/>' },
    { cat: 'Animals', name: 'rabbit', content: '<path d="M12 2c1 3 1 6 0 9-2 1-4 1-6 0 1-3 1-6 0-9 2 1 4 1 6 0z"/><path d="M8 11c-2 0-3-2-2-4 2-1 4-1 6 0 1 2 0 4-2 4z"/><circle cx="10" cy="8" r="1"/>' },

    // Travel
    { cat: 'Travel', name: 'compass', content: '<circle cx="12" cy="12" r="10"/><path d="M16.24 7.76l-2.12 6.36-6.36 2.12 2.12-6.36 6.36-2.12z"/>' },
    { cat: 'Travel', name: 'tent', content: '<path d="M13 22v-8l-1-4-1 4v8"/><path d="M6 22v-8l-1-4-1 4v8"/><path d="M20 22v-8l-1-4-1 4v8"/><path d="M3 22h18"/><path d="M12 2L3 22"/><path d="M12 2l9 20"/>' },
    { cat: 'Travel', name: 'suitcase', content: '<rect x="4" y="4" width="16" height="16" rx="2" ry="2"/><path d="M10 4V2"/><path d="M14 4V2"/><path d="M10 22v-2"/><path d="M14 22v-2"/><path d="M12 12v4"/>' },
    { cat: 'Travel', name: 'train', content: '<rect x="4" y="3" width="16" height="14" rx="2" ry="2"/><circle cx="8" cy="17" r="1"/><circle cx="16" cy="17" r="1"/><rect x="9" y="7" width="6" height="4" rx="1"/>' },
    { cat: 'Travel', name: 'subway', content: '<rect x="4" y="4" width="16" height="16" rx="2" ry="2"/><path d="M4 10h16"/><circle cx="8" cy="15" r="1"/><circle cx="16" cy="15" r="1"/>' },

    // Shopping
    { cat: 'Shopping', name: 'tag', content: '<path d="M18 7.5l-1.5-1.5L3 19.5"/><path d="M14 3l7 7"/><path d="M7 3H3v4"/><path d="M17 17v4h-4"/>' },
    { cat: 'Shopping', name: 'wallet', content: '<path d="M21 12V7a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v5a2 2 0 0 0 2 2h12a2 2 0 0 1 2 2v1"/><path d="M17 17v2a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-2"/>' },
    { cat: 'Shopping', name: 'gift', content: '<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13"/><path d="M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7"/><path d="M7.5 8a2.5 2.5 0 0 1 0-5A4.8 8 0 0 1 12 8a4.8 8 0 0 1 4.5-5 2.5 2.5 0 0 1 0 5"/>' },
    { cat: 'Shopping', name: 'receipt', content: '<path d="M4 2h16a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z"/><path d="M13 10h-6"/><path d="M13 14h-6"/><path d="M9 18h6"/><path d="M9 6h6"/>' },
    { cat: 'Shopping', name: 'store', content: '<path d="M3 8h18"/><path d="M4 8V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v2"/><path d="M8 12v6"/><path d="M12 12v6"/><path d="M16 12v6"/><path d="M3 22h18"/>' },

    // Social
    { cat: 'Social', name: 'heart', content: '<path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>' },
    { cat: 'Social', name: 'share', content: '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/>' },
    { cat: 'Social', name: 'users', content: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>' },
    { cat: 'Social', name: 'user-plus', content: '<path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="8.5" cy="7" r="4"/><line x1="20" y1="8" x2="20" y2="14"/><line x1="23" y1="11" x2="17" y2="11"/>' },
    { cat: 'Social', name: 'user-minus', content: '<path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="8.5" cy="7" r="4"/><line x1="23" y1="11" x2="17" y2="11"/>' },

    // Finance
    { cat: 'Finance', name: 'banknote', content: '<rect x="2" y="6" width="20" height="12" rx="2" ry="2"/><circle cx="12" cy="12" r="2"/><path d="M6 12h4M14 12h4"/>' },
    { cat: 'Finance', name: 'percent', content: '<line x1="19" y1="5" x2="5" y2="19"/><circle cx="6.5" cy="6.5" r="2.5"/><circle cx="17.5" cy="17.5" r="2.5"/>' },
    { cat: 'Finance', name: 'pie-chart', content: '<path d="M21.21 15.89A10 10 0 1 1 8 2.83"/><path d="M22 12A10 10 0 0 0 12 2"/>' },
    { cat: 'Finance', name: 'trending-up', content: '<polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/>' },
    { cat: 'Finance', name: 'trending-down', content: '<polyline points="23 18 13.5 8.5 8.5 13.5 1 6"/><polyline points="17 18 23 18 23 12"/>' },

    // Tools
    { cat: 'Tools', name: 'hammer', content: '<path d="M16 22a1 1 0 0 1-1-1v-4a1 1 0 0 1 .29-.71l5.72-5.72a1 1 0 0 1 1.42 1.42L17.71 21.7A1 1 0 0 1 17 22h-1z"/><path d="M19 13v-3l-8 8-3-3 8-8z"/>' },
    { cat: 'Tools', name: 'wrench', content: '<path d="M18.36 6.64a9 9 0 0 1 0 12.72M15.5 3.65a5 5 0 0 1 0 7.1l-1.8 1.75L4 4l1.75-1.8a5 5 0 0 1 7.1 0l4.5 4.5z"/>' },
    { cat: 'Tools', name: 'scissors', content: '<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><line x1="20" y1="4" x2="8.12" y2="15.88"/><line x1="14.47" y1="14.48" x2="20" y2="20"/><line x1="8.12" y1="8.12" x2="12" y2="12"/>' },
    { cat: 'Tools', name: 'paintbrush', content: '<path d="M13 13l9-7"/><path d="M11.26 11.26L7 7.01"/><path d="M16 8l-6.72-3.76"/><path d="M2 12h1"/><path d="M7 8h1"/><path d="M11 16h1"/><path d="M15 12h1"/>' },
    { cat: 'Tools', name: 'spray-can', content: '<path d="M5 13l5-5"/><path d="M5 8l5 5"/><path d="M5 18h14"/><path d="M5 13h14"/><path d="M5 8h14"/><path d="M12 8v10"/>' },

    // Office
    { cat: 'Office', name: 'printer', content: '<polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8" rx="1"/>' },
    { cat: 'Office', name: 'ruler', content: '<path d="M21 3H3v2h18V3zM21 10H3v2h18V10zM21 17H3v2h18v-2z"/><path d="M3 21h18"/>' },
    { cat: 'Office', name: 'stapler', content: '<path d="M2 12h20"/><path d="M12 12v8"/><path d="M8 12v8"/><path d="M16 12v8"/><path d="M4 8h16"/><path d="M4 4h16"/>' },
    { cat: 'Office', name: 'paperclip', content: '<path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48"/>' },
    { cat: 'Office', name: 'calculator', content: '<rect x="4" y="2" width="16" height="20" rx="2" ry="2"/><path d="M8 6h8"/><path d="M8 12h8"/><path d="M8 18h4"/><path d="M16 16v4"/><path d="M12 16v4"/>' },

    // Weather
    { cat: 'Weather', name: 'sun', content: '<circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>' },
    { cat: 'Weather', name: 'cloud', content: '<path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"/>' },
    { cat: 'Weather', name: 'rain', content: '<path d="M16 13v8"/><path d="M8 13v8"/><path d="M12 15v8"/><path d="M20 16.58A5 5 0 0 0 18 7h-1.26A8 8 0 1 0 4 15.25"/>' },
    { cat: 'Weather', name: 'snowflake', content: '<line x1="2" y1="12" x2="22" y2="12"/><line x1="12" y1="2" x2="12" y2="22"/><line x1="4.93" y1="4.93" x2="19.07" y2="19.07"/><line x1="4.93" y1="19.07" x2="19.07" y2="4.93"/><line x1="12" y1="2" x2="12" y2="22"/>' },
    { cat: 'Weather', name: 'storm', content: '<path d="M19.34 17.34A7 7 0 1 1 11.5 2h6.34a1 1 0 0 1 .83.95l.93 4.71a1 1 00 0 1-.4 1.06l-1.5 1.12a1 1 0 0 0-.4 1.06l.93 4.71a1 1 0 0 1-.83 1.18z"/>' },

    // Real Estate
    { cat: 'Real Estate', name: 'house', content: '<path d="M3 12l2-2m0 0l7-7 7 7M5 10v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-8"/>' },
    { cat: 'Real Estate', name: 'key', content: '<path d="M21 2l-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3m-3.5 3.5L19 4"/>' },
    { cat: 'Real Estate', name: 'door', content: '<path d="M18 22V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v18"/><path d="M12 10h.01"/>' },
    { cat: 'Real Estate', name: 'window', content: '<rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="9" y1="21" x2="9" y2="9"/>' },
    { cat: 'Real Estate', name: 'garage', content: '<path d="M2 20h20"/><path d="M4 20V8l8-6 8 6v12"/><path d="M12 4v16"/>' },

    // Maps
    { cat: 'Maps', name: 'location', content: '<path d="M12 2a10 10 0 0 0-7 17l7-3 7 3a10 10 0 0 0-7-17z"/>' },
    { cat: 'Maps', name: 'route', content: '<path d="M4 19v-1a8 8 0 0 1 8-8h4"/><path d="M20 3v1a8 8 0 0 1-8 8h-4"/><circle cx="4" cy="4" r="2"/><circle cx="20" cy="20" r="2"/>' },
    { cat: 'Maps', name: 'landmark', content: '<path d="M12 2v20M8 22v-6l4-4 4 4v6"/><path d="M16 2v4"/><path d="M8 6v4"/>' },
    { cat: 'Maps', name: 'signpost', content: '<path d="M12 2v20"/><path d="M16 6H8"/><path d="M18 12H6"/><path d="M16 18H8"/>' },
    { cat: 'Maps', name: 'flag', content: '<path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" y1="22" x2="4" y2="15"/>' },

    // Miscellaneous
    { cat: 'Miscellaneous', name: 'infinity', content: '<path d="M12 12c-2-4-4-2-4-2s2-2 4-2 4 2 4 2-2 2-4 2z"/><path d="M12 12c2 4 4 2 4 2s-2 2-4 2-4-2-4-2 2-2 4-2z"/>' },
    { cat: 'Miscellaneous', name: 'zap-off', content: '<path d="M12.41 12.41L13 22l-7-4-7-4 3.5-9 3.5 7H11"/><path d="M17.92 13.5l1.69 3.9M17.33 11.34 22 2"/>' },
    { cat: 'Miscellaneous', name: 'flame', content: '<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>' },
    { cat: 'Miscellaneous', name: 'anchor', content: '<path d="M12 9v12m0-12v-3a2 2 0 1 0-4 0v3m4-3a2 2 0 1 1 4 0v3m-4-3a2 2 0 0 0-2 2v3"/><circle cx="12" cy="9" r="4"/>' },
    { cat: 'Miscellaneous', name: 'feather', content: '<path d="M12 1v15m0 0l-5-5m5 5l5-5M4 21c.6.5 1.2 1 2.5 1C10 22 12 20 14 18c.5 1.5 1 2.5 2 2.5 1.5 0 2.5-1 2.5-2.5c0-1.5-1-2.5-2.5-2.5c-1 0-1.5.5-2 1.5c-.5-1-1-1.5-2-1.5c-1.5 0-2.5 1-2.5 2.5c0 1.5 1 2.5 2.5 2.5c1 0 1.5-.5 2-1.5"/>' }
];

// --- MODIFIERS (14 Modifiers = many icon variants) ---
const modifiers = [
    { sfx: '', style: 'line', func: c => c },
    { sfx: '-plus', style: 'line', func: c => `${c}<path d="M16 19h6 M19 16v6"/>` },
    { sfx: '-minus', style: 'line', func: c => `${c}<path d="M16 19h6"/>` },
    { sfx: '-check', style: 'line', func: c => `${c}<path d="M15 19l2 2 4-4"/>` },
    { sfx: '-x', style: 'line', func: c => `${c}<path d="M17 17l4 4 M21 17l-4 4"/>` },
    { sfx: '-off', style: 'line', func: c => `${c}<line x1="2" y1="2" x2="22" y2="22"/>` },
    { sfx: '-circle', style: 'line', func: c => `<circle cx="12" cy="12" r="10"/><g transform="translate(6, 6) scale(0.5)">${c}</g>` },
    { sfx: '-square', style: 'line', func: c => `<rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><g transform="translate(6, 6) scale(0.5)">${c}</g>` },
    { sfx: '-thin', style: 'line', func: c => `<g stroke-width="1">${c}</g>` },
    { sfx: '-bold', style: 'line', func: c => `<g stroke-width="3">${c}</g>` },
    { sfx: '-filled', style: 'fill', func: c => `<g fill="currentColor" stroke="currentColor">${c}</g>` },
    { sfx: '-duotone', style: 'duotone', func: c => `<g opacity="0.3" fill="currentColor" stroke="currentColor">${c}</g><g>${c}</g>` },
    { sfx: '-glyph', style: 'fill', func: c => `<g fill="none" stroke="currentColor" stroke-width="1">${c}</g>` },
    { sfx: '-solid', style: 'fill', func: c => `<g fill="currentColor" stroke="none">${c}</g>` }
];

// Strict validation
function isValidSVGContent(content) {
    if (!content) return false;
    const validTags = ['<path', '<circle', '<rect', '<line', '<polyline', '<polygon'];
    return validTags.some(tag => content.includes(tag));
}

const allIcons = [];
let idCounter = 1;

baseIconsData.forEach(base => {
    modifiers.forEach(mod => {
        const generatedContent = mod.func(base.content);
        if (isValidSVGContent(generatedContent)) {
            allIcons.push({
                id: `icon-${idCounter++}`,
                name: base.name + mod.sfx,
                category: base.cat,
                style: mod.style,
                content: generatedContent
            });
        }
    });
});

export const allIconsArray = allIcons;
export const categories = [...new Set(allIcons.map(i => i.category))];
export const filterTabs = ['All', 'Favorites', 'Recent', ...categories];
