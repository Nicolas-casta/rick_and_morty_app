import { Button } from '../atoms/Button'

interface PaginationProps {
    currentPage: number
    totalPages: number
    onNext: () => void
    onPrev: () => void
}

export function Pagination({
    currentPage,
    totalPages,
    onNext,
    onPrev,
}: PaginationProps) {
    return (
        <div className="flex items-center justify-center gap-4 py-8" aria-label="Paginación">
            <Button
                variant="outline"
                size="sm"
                onClick={onPrev}
                disabled={currentPage <= 1}
                aria-label="Página anterior"
            >
                Anterior
            </Button>

            <span className="text-sm text-[var(--color-text-muted)]">
                Página <strong className="text-[var(--color-text)]">{currentPage}</strong> de{' '}
                <strong className="text-[var(--color-text)]">{totalPages}</strong>
            </span>

            <Button
                variant="outline"
                size="sm"
                onClick={onNext}
                disabled={currentPage >= totalPages}
                aria-label="Página siguiente"
            >
                Siguiente
            </Button>
        </div>
    )
}