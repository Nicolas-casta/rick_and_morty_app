import { ReactNode } from 'react'

interface FilterBarProps {
    children: ReactNode
    onReset?: () => void
}

export function FilterBar({ children, onReset }: FilterBarProps) {
    return (
        <div className="w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)] p-4">
            <div className="flex flex-wrap gap-3 items-end">
                {children}
                {onReset && (
                    <button
                        onClick={onReset}
                        className="px-3 py-2 text-sm text-[var(--color-text-muted)] hover:text-[var(--color-text)] transition-colors self-end"
                        aria-label="Limpiar filtros"
                    >
                        Limpiar
                    </button>
                )}
            </div>
        </div>
    )
}