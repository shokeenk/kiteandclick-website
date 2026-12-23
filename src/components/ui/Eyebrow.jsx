export default function Eyebrow({ className = 'text-muted', children }) {
  return (
    <p className={`text-[11px] font-semibold tracking-[0.12em] uppercase md:text-[13px] ${className}`}>
      {children}
    </p>
  )
}
