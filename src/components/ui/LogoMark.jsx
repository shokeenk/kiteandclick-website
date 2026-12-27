import mark from '../../assets/kc-mark.svg'

// Decorative: the name "kite & click" always sits next to it or nearby.
export default function LogoMark({ className, lazy = false }) {
  return (
    <img
      src={mark}
      alt=""
      width="620"
      height="664"
      loading={lazy ? 'lazy' : undefined}
      className={`object-contain ${className}`}
    />
  )
}
