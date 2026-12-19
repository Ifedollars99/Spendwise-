import { ChevronLeft, ChevronRight } from 'lucide-react'
import { cn } from '../../utils/cn'

const ELLIPSIS = 'ellipsis'

const getPageItems = (currentPage, totalPages) => {
  if (totalPages <= 5) {
    return Array.from({ length: totalPages }, (_, index) => index + 1)
  }
  if (currentPage <= 3) return [1, 2, 3, 4, ELLIPSIS, totalPages]
  if (currentPage >= totalPages - 2) {
    return [1, ELLIPSIS, totalPages - 3, totalPages - 2, totalPages - 1, totalPages]
  }
  return [1, ELLIPSIS, currentPage - 1, currentPage, currentPage + 1, ELLIPSIS, totalPages]
}

export function Pagination({ page, totalPages, totalItems, pageSize, onPageChange }) {
  if (totalItems === 0 || totalPages <= 0) return null

  const start = (page - 1) * pageSize + 1
  const end = Math.min(page * pageSize, totalItems)
  const items = getPageItems(page, totalPages)

  const navButton =
    'flex h-8 w-8 items-center justify-center rounded-lg border border-line bg-surface text-muted transition-colors hover:border-line-strong hover:text-ink disabled:pointer-events-none disabled:opacity-40'

  return (
    <div className="flex flex-col gap-3 border-t border-line px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:px-5">
      <p className="text-[11px] text-muted">
        Showing <span className="font-bold text-ink">{start}</span>–
        <span className="font-bold text-ink">{end}</span> of{' '}
        <span className="font-bold text-ink">{totalItems}</span>
      </p>

      <nav className="flex items-center justify-between gap-2 sm:justify-end" aria-label="Pagination">
        <span className="text-[11px] font-medium text-muted sm:hidden">
          Page {page} of {totalPages}
        </span>
        <div className="hidden items-center gap-1 sm:flex">
          <button
            type="button"
            className={cn(navButton, 'mr-1')}
            onClick={() => onPageChange(page - 1)}
            disabled={page <= 1}
            aria-label="Previous page"
          >
            <ChevronLeft size={15} aria-hidden="true" />
          </button>

          {items.map((item, index) =>
            item === ELLIPSIS ? (
              <span
                key={`ellipsis-${index}`}
                className="flex h-8 w-6 items-center justify-center text-xs text-subtle"
                aria-hidden="true"
              >
                …
              </span>
            ) : (
              <button
                key={item}
                type="button"
                onClick={() => onPageChange(item)}
                aria-label={`Go to page ${item}`}
                aria-current={item === page ? 'page' : undefined}
                className={cn(
                  'h-8 min-w-8 rounded-lg px-2 text-[11px] font-bold transition-colors',
                  item === page
                    ? 'bg-[#15372b] text-white dark:bg-[#a7e3c6] dark:text-[#0c1d16]'
                    : 'text-muted hover:bg-surface-3 hover:text-ink',
                )}
              >
                {item}
              </button>
            ),
          )}

          <button
            type="button"
            className={cn(navButton, 'ml-1')}
            onClick={() => onPageChange(page + 1)}
            disabled={page >= totalPages}
            aria-label="Next page"
          >
            <ChevronRight size={15} aria-hidden="true" />
          </button>
        </div>

        <div className="flex items-center gap-1 sm:hidden">
          <button
            type="button"
            className={navButton}
            onClick={() => onPageChange(page - 1)}
            disabled={page <= 1}
            aria-label="Previous page"
          >
            <ChevronLeft size={15} aria-hidden="true" />
          </button>
          <button
            type="button"
            className={navButton}
            onClick={() => onPageChange(page + 1)}
            disabled={page >= totalPages}
            aria-label="Next page"
          >
            <ChevronRight size={15} aria-hidden="true" />
          </button>
        </div>
      </nav>
    </div>
  )
}
