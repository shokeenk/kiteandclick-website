// 1280px of content plus the side padding.
export default function Container({ className = '', children }) {
  return <div className={`mx-auto max-w-[1344px] px-5 md:px-8 ${className}`}>{children}</div>
}
