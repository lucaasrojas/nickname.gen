import Generator from '@/components/Generator'

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-x-hidden">
      {/* ambient glows */}
      <div className="pointer-events-none fixed top-[-20%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-[radial-gradient(circle,rgba(192,132,252,0.06)_0%,transparent_70%)] z-0" />
      <div className="pointer-events-none fixed bottom-[-20%] right-[-10%] w-[50vw] h-[50vw] rounded-full bg-[radial-gradient(circle,rgba(126,255,212,0.05)_0%,transparent_70%)] z-0" />

      <div className="relative z-10 max-w-3xl mx-auto px-6 py-14">
        {/* header */}
        <header className="text-center mb-12">
          <p className="font-mono text-[11px] text-[var(--cyan)] tracking-[0.2em] uppercase mb-4 opacity-80">
            // nickname.gen v2.0
          </p>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight leading-tight mb-3">
            <span style={{ color: 'var(--pink)' }}>cute</span>
            {' & '}
            <span style={{ color: 'var(--lavender)' }}>corrupted</span>
          </h1>
          <p className="text-[var(--muted)] text-sm max-w-sm mx-auto leading-relaxed">
            generate handles that are soft on the outside, broken on the inside.
          </p>
        </header>

        <Generator />

        <footer className="text-center mt-8 font-mono text-[11px] text-[var(--border)] tracking-widest">
          // tap any name to copy · check = live availability lookup
        </footer>
      </div>
    </main>
  )
}
