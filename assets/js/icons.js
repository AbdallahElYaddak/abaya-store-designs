/* Line icons (24px grid, stroke = currentColor) shared by every direction. */
window.Icon = (function () {
  const s = (d, w = 1.5) => `<svg class="ic" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  return {
    bag: (w) => s('<path d="M5 8h14l-1 12H6L5 8z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>', w),
    search: (w) => s('<circle cx="11" cy="11" r="6.5"/><path d="m20 20-4.2-4.2"/>', w),
    heart: (w) => s('<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>', w),
    user: (w) => s('<circle cx="12" cy="8" r="3.6"/><path d="M5 20c1.2-3.6 4-5.2 7-5.2s5.8 1.6 7 5.2"/>', w),
    menu: (w) => s('<path d="M4 7h16M4 12h16M4 17h16"/>', w),
    truck: (w) => s('<path d="M3 6h11v10H3zM14 10h4l3 3v3h-7"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17.5" cy="17.5" r="1.8"/>', w),
    shield: (w) => s('<path d="M12 3 5 6v5c0 4.5 3 8 7 10 4-2 7-5.5 7-10V6l-7-3z"/><path d="m9 12 2 2 4-4"/>', w),
    swap: (w) => s('<path d="M4 9h13l-3-3M20 15H7l3 3"/>', w),
    ruler: (w) => s('<path d="M3 15 15 3l6 6L9 21z"/><path d="m7 11 2 2M10 8l2 2M13 5l2 2"/>', w),
    arrow: (w) => s('<path d="M19 12H5m6-6-6 6 6 6"/>', w),
    plus: (w) => s('<path d="M12 5v14M5 12h14"/>', w),
    minus: (w) => s('<path d="M5 12h14"/>', w),
    star: (w) => s('<path d="m12 3 2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.4 6.7 19.4l1.2-6L3.4 9.3l6-.7z"/>', w),
    needle: (w) => s('<path d="M20 4 7 17"/><path d="M17 4h3v3"/><path d="M7 17c-2 2-4 2-4 0s3-2 5-1"/>', w),
    close: (w) => s('<path d="M6 6l12 12M18 6 6 18"/>', w),
    filter: (w) => s('<path d="M4 6h16M7 12h10M10 18h4"/>', w),
  };
})();
