import { useNavigate } from 'react-router-dom'
import { ArrowLeft, LayoutDashboard } from 'lucide-react'
import { Button } from '../components/ui/Button'
import { Card } from '../components/ui/Card'
import { usePageTitle } from '../hooks/usePageTitle'

export function NotFoundPage() {
  usePageTitle('Page not found')
  const navigate = useNavigate()

  const handleGoBack = () => {
    if (window.history.length > 1) {
      navigate(-1)
    } else {
      navigate('/dashboard')
    }
  }

  return (
    <div className="flex min-h-[62vh] items-center justify-center py-4">
      <Card className="animate-rise relative w-full max-w-xl overflow-hidden px-6 py-10 text-center sm:px-10 sm:py-12">
        <div
          className="pointer-events-none absolute -top-24 left-1/2 h-56 w-56 -translate-x-1/2 rounded-full bg-brand-soft/70 blur-3xl"
          aria-hidden="true"
        />
        <div className="relative">
          <p className="font-display text-[86px] leading-none tracking-[-0.03em] text-brand italic sm:text-[104px]">
            404
          </p>
          <p className="eyebrow mt-4">Page not found</p>
          <h1 className="mt-2.5 text-[26px] leading-[1.1] font-semibold tracking-[-0.04em] text-ink sm:text-[30px]">
            This page slipped through the cracks.
          </h1>
          <p className="mx-auto mt-3 max-w-sm text-[13px] leading-relaxed text-muted">
            The page you&apos;re looking for doesn&apos;t exist or may have moved. Let&apos;s get you
            back to your money overview.
          </p>

          <div className="mt-7 flex flex-col-reverse items-stretch justify-center gap-2.5 sm:flex-row sm:items-center">
            <Button variant="secondary" onClick={handleGoBack}>
              <ArrowLeft size={15} strokeWidth={2} aria-hidden="true" />
              Go back
            </Button>
            <Button onClick={() => navigate('/dashboard')}>
              <LayoutDashboard size={15} strokeWidth={2} aria-hidden="true" />
              Back to overview
            </Button>
          </div>
        </div>
      </Card>
    </div>
  )
}
