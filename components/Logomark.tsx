export default function Logomark({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden
    >
      <rect x="2" y="2" width="20" height="20" rx="2" stroke="currentColor" strokeWidth="1.6" />
      <path d="M12 2V22" stroke="currentColor" strokeWidth="1.6" />
      <path d="M2 12H22" stroke="currentColor" strokeWidth="1.6" />
      <rect x="12" y="2" width="10" height="10" fill="currentColor" className="text-brass" opacity="0.9" />
    </svg>
  );
}
