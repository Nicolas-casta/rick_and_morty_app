import { Button } from '../atoms/Button'

interface ErrorStateProps {
    message?: string
    onRetry?: () => void
}

export function ErrorState({
    message = 'Algo salió mal. Intenta de nuevo.',
    onRetry,
}: ErrorStateProps) {
    return (
        <div
            role="alert"
            className="flex flex-col items-center justify-center gap-4 py-16 text-center"
        >
            <div className="text-5xl">⚠️</div>
            <p className="text-[var(--color-text-muted)] max-w-sm">{message}</p>
            {onRetry && (
                <Button variant="outline" onClick={onRetry}>
                    Reintentar
                </Button>
            )}
        </div>
    )
}