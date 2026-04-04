// ResizeObserver loop suppression (Standard fix for GSAP/ScrollTrigger/Webpack Dev Server noise)
if (typeof window !== 'undefined') {
  // 1. Console.error suppression
  const originalError = console.error;
  console.error = (...args) => {
    if (args[0]?.includes?.('ResizeObserver loop completed') || args[0]?.includes?.('ResizeObserver loop limit exceeded')) {
      return;
    }
    originalError.apply(console, args);
  };

  // 2. Global Error Event suppression (capture phase)
  window.addEventListener(
    'error',
    (e) => {
      const msg = e.message || e.error?.message || '';
      if (typeof msg === 'string' && msg.toLowerCase().includes('resizeobserver')) {
        e.stopImmediatePropagation();
        e.stopPropagation();
        e.preventDefault();
      }
    },
    true
  );

  // 3. window.onerror suppression
  const originalOnerror = window.onerror;
  window.onerror = (message, source, lineno, colno, error) => {
    const msg = (typeof message === 'object' ? message.message : message) || '';
    if (typeof msg === 'string' && msg.toLowerCase().includes('resizeobserver')) {
      return true;
    }
    if (originalOnerror) return originalOnerror(message, source, lineno, colno, error);
  };

  // 4. Unhandled Rejection suppression
  window.addEventListener(
    'unhandledrejection',
    (e) => {
      const msg = e.reason?.message || '';
      if (typeof msg === 'string' && msg.toLowerCase().includes('resizeobserver')) {
        e.stopImmediatePropagation();
        e.preventDefault();
      }
    },
    true
  );

  // 5. Brute-force CSS suppression of the overlay if it still spawns
  const style = document.createElement('style');
  style.id = 'suppress-overlay-style';
  style.innerHTML = `
    #webpack-dev-server-client-overlay,
    #webpack-dev-server-client-overlay-div {
      display: none !important;
      visibility: hidden !important;
      opacity: 0 !important;
      pointer-events: none !important;
    }
  `;
  document.head.appendChild(style);
}
