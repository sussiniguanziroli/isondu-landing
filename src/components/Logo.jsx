export default function Logo({ size = 32 }) {
  return (
    <>
      <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
        <rect x="0.5" y="0.5" width="31" height="31" rx="7.5" fill="#0e130f" stroke="#2c4a35" />
        <circle cx="16" cy="16" r="8.2" fill="none" stroke="#84b041" strokeWidth="3.4" />
        <circle cx="16" cy="16" r="3.4" fill="#84b041" />
      </svg>
      <span>is<em>On</em>Du</span>
    </>
  )
}
