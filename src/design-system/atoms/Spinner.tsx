interface SpinnerProps {
    size?: 'sm' | 'md' | 'lg'
}

const sizeStyles = {
    sm: 'w-4 h-4',
    md: 'w-6 h-6',
    lg: 'w-10 h-10',
}

export function Spinner({ size = 'md' }: SpinnerProps) {
    return (
        <div
            role="status"
            aria-label="Cargando"
            className={`${sizeStyles[size]} animate-spin rounded-full border-2 border-[var(--color-border)] border-t-[var(--color-accent)]`}
        />
    )
}