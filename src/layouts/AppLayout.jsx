import { useEffect, useRef, useState } from 'react'
import { Link, Outlet, useLocation } from 'react-router-dom'
import { Menu } from 'lucide-react'
import { Brand } from '../components/ui/Brand'
import { Sidebar, SidebarContent } from '../components/layout/Sidebar'
import { useEscapeKey } from '../hooks/useEscapeKey'
import { useFocusTrap } from '../hooks/useFocusTrap'
import { useLockBodyScroll } from '../hooks/useLockBodyScroll'

export function AppLayout() {
  const [mobileNavOpen, setMobileNavOpen] = useState(false)
  const location = useLocation()
  const panelRef = useRef(null)

  useLockBodyScroll(mobileNavOpen)
  useEscapeKey(() => setMobileNavOpen(false), mobileNavOpen)
  useFocusTrap(panelRef, mobileNavOpen)

  useEffect(() => {
    setMobileNavOpen(false)
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
  }, [location.pathname])

  return (
    <div className="min-h-dvh bg-canvas">
      <Sidebar />

      <header className="sticky top-0 z-40 flex h-16 items-center justify-between border-b border-line bg-canvas/90 px-4 backdrop-blur-md sm:px-6 lg:hidden">
        <Link to="/dashboard" className="rounded-xl" aria-label="SpendWise overview">
          <Brand />
        </Link>
        <button
          type="button"
          onClick={() => setMobileNavOpen(true)}
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-surface text-ink shadow-sm transition-colors hover:bg-surface-2"
          aria-label="Open navigation"
          aria-expanded={mobileNavOpen}
          aria-controls="mobile-navigation"
        >
          <Menu size={19} aria-hidden="true" />
        </button>
      </header>

      <main className="lg:pl-[264px]">
        <div className="mx-auto w-full max-w-[1440px] px-4 py-6 sm:px-6 sm:py-8 lg:px-8 lg:py-9 xl:px-10">
          <div key={location.pathname} className="animate-fade-in">
            <Outlet />
          </div>
        </div>
      </main>

      {mobileNavOpen ? (
        <div className="fixed inset-0 z-[65] lg:hidden">
          <div
            className="absolute inset-0 bg-[#06100c]/55 backdrop-blur-[2px] animate-fade-in"
            onClick={() => setMobileNavOpen(false)}
            aria-hidden="true"
          />
          <aside
            id="mobile-navigation"
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label="Navigation menu"
            tabIndex={-1}
            className="absolute inset-y-0 left-0 flex w-[290px] max-w-[86vw] flex-col border-r border-line bg-canvas px-4 py-5 shadow-2xl animate-slide-in-left"
          >
            <SidebarContent
              onNavigate={() => setMobileNavOpen(false)}
              onClose={() => setMobileNavOpen(false)}
            />
          </aside>
        </div>
      ) : null}
    </div>
  )
}
