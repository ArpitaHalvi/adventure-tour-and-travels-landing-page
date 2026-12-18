const base = { width: 20, height: 20, viewBox: "0 0 24 24", fill: "currentColor", "aria-hidden": true } as const;

export const PhoneIcon = () => (
  <svg {...base}>
    <path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1z" />
  </svg>
);

export const WhatsAppIcon = () => (
  <svg {...base} fill="none" stroke="currentColor" strokeWidth={2} strokeLinejoin="round">
    <path d="M3 21l1.6-4.8A9 9 0 1 1 8 19.500z" />
    <path fill="currentColor" stroke="none" d="M8.700 7.500c.3-.3.900-.3 1.100.1l.900 2.100c.1.300-.4.900-.7 1.200.8 1.600 2.1 2.900 3.800 3.600.3-.3.800-1 1.100-1s2 .900 2.2 1.100c.100.2.100 1.100-.5 1.800-.7.700-1.800.900-2.900.5-3.100-1-5.6-3.700-6.100-5.8-.2-1.300.4-2.900 1.100-3.600z" />
  </svg>
);
