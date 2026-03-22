import { useLocationById } from '../hooks/useLocations'
import { Skeleton } from '../../../design-system/atoms/Skeleton'
import { ErrorState } from '../../../design-system/molecules/ErrorState'
import { motion } from 'framer-motion'

interface LocationDetailPageProps {
    id: number
}

function DetailSkeleton() {
    return (
        <div className="max-w-2xl mx-auto px-4 py-8 flex flex-col gap-6">
            <Skeleton className="h-8 w-48" />
            <div className="rounded-xl border border-[var(--color-border)] p-6 flex flex-col gap-4">
                {Array.from({ length: 4 }).map((_, i) => (
                    <Skeleton key={i} className="h-4 w-full" />
                ))}
            </div>
        </div>
    )
}

export function LocationDetailPage({ id }: LocationDetailPageProps) {
    const { data, isLoading, isError, refetch } = useLocationById(id)

    if (isLoading) return <DetailSkeleton />

    if (isError) return (
        <ErrorState
            message="No se pudo cargar la ubicación."
            onRetry={() => void refetch()}
        />
    )

    if (!data) return null

    return (
        <motion.main
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="max-w-2xl mx-auto px-4 py-8 flex flex-col gap-6"
        >
            <button
                onClick={() => window.history.back()}
                className="text-sm text-[var(--color-text-muted)] hover:text-[var(--color-text)] transition-colors w-fit"
                aria-label="Volver"
            >
                ← Volver
            </button>

            <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-card)] p-6 flex flex-col gap-4">
                <h1 className="text-2xl font-bold text-[var(--color-text)]">{data.name}</h1>

                <div className="flex flex-col gap-3">
                    {[
                        { label: 'Tipo', value: data.type || 'N/A' },
                        { label: 'Dimensión', value: data.dimension || 'N/A' },
                        { label: 'Residentes', value: String(data.residents.length) },
                    ].map(({ label, value }) => (
                        <div key={label} className="flex flex-col gap-0.5">
                            <span className="text-xs text-[var(--color-text-muted)] uppercase tracking-wide">
                                {label}
                            </span>
                            <span className="text-sm text-[var(--color-text)]">{value}</span>
                        </div>
                    ))}
                </div>
            </div>
        </motion.main>
    )
}