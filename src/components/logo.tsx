/** The ledger mark from the app icon, redrawn as vector. */
export function LogoMark({ className = "size-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true" className={className}>
      <rect width="48" height="48" rx="10" fill="#16335b" />
      <path d="M12 12.5h3.5v23H10.5v-21.5a1.5 1.5 0 0 1 1.5-1.5Z" fill="none" stroke="#f0a11b" strokeWidth="1.8" />
      <path d="M18 12.5h17.5v12M18 35.5h17.5v-4M18 16.5h17.5M18 31.8h12" fill="none" stroke="#fff" strokeWidth="1.8" />
      <path d="M19.5 20h8M19.5 23h8M19.5 20h2.5c4.5 0 4.500 6 0 6h-2l5.500 5" fill="none" stroke="#f0a11b" strokeWidth="1.8" />
      <path d="m29.500 28 3 3 6-6.500" fill="none" stroke="#2fc38d" strokeWidth="2.600" />
    </svg>
  );
}
