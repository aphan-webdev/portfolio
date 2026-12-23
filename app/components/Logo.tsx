export default function Logo({ className }: { className?: string }) {
  return (
    <svg viewBox="42 43 333 174" fill="rgba(125, 183, 200, 1)" aria-hidden="true" className={className}>
      {/* A */}
      <path d="M99.4 66.5A38 38 0 0 1 164.6 66.5L217 159A37 37 0 0 1 176 214L141 205Q132 203 123 205L88 214A37 37 0 0 1 47.3 159Z" />
      {/* P */}
      <path d="M243 84C243 73 248 65 258 60C291 42 331 35 355 60C364 70 375 90 375 105C375 127 356 141 333 150C318 156 309 168 309 184A33 33 0 0 1 243 184Z" />
    </svg>
  );
}
