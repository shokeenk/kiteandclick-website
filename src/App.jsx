import mark from './assets/kc-mark.png'

// Starter screen. The homepage is built on the feat/homepage branch.
export default function App() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 px-8 text-center">
      <img src={mark} alt="" className="h-16 w-14 object-contain" />
      <h1 className="text-5xl font-light tracking-tight">
        kite &amp; <span className="text-accent">click</span>
      </h1>
      <p className="text-body">Homepage coming soon.</p>
    </main>
  )
}
