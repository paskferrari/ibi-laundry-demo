import BottomNav from '@/components/BottomNav'

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <header className="sticky top-0 z-40 flex items-center gap-3 px-4 py-3 border-b" style={{ background: '#0E1A10', borderColor: 'rgba(255,255,255,0.08)' }}>
        <a href="/">
          <img src="/logo.svg" alt="IBI Laundry" className="w-7 h-7 rounded-lg" />
        </a>
        <div>
          <div className="text-[13px] leading-none" style={{ color: '#FAFAF7', fontWeight: 800 }}>IBI Laundry</div>
          <div className="text-[10px] leading-none mt-0.5" style={{ color: 'rgba(250,250,247,0.35)', letterSpacing: '0.08em' }}>FORO ITALICO · 2026</div>
        </div>
        <div className="ml-auto">
          <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full" style={{ background: '#5dd48a', color: '#0E1A10' }}>DEMO</span>
        </div>
      </header>
      <main className="pb-20" style={{ background: '#FAFAF7', color: '#0E1A10', minHeight: 'calc(100vh - 56px)' }}>
        {children}
      </main>
      <BottomNav />
    </>
  )
}
