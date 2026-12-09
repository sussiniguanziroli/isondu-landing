export default function Logo({ size = 32 }) {
  return (
    <>
      <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
        <rect width="32" height="32" rx="8" fill="#0e130f" stroke="#2c4a35" />
        <circle cx="16" cy="16" r="8.2" fill="none" stroke="#84b041" strokeWidth="3.4" />
        <circle cx="16" cy="16" r="3.4" fill="#84b041" />
      </svg>
      <span>is<em>On</em>Du</span>
    </>
  )
}
