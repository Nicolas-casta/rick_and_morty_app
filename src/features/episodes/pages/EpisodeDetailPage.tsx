import { useEpisodeById } from '../hooks/useEpisodes'
import { Skeleton } from '../../../design-system/atoms/Skeleton'
import { ErrorState } from '../../../design-system/molecules/ErrorState'
import { motion } from 'framer-motion'

interface EpisodeDetailPageProps {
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

export function EpisodeDetailPage({ id }: EpisodeDetailPageProps) {
    const { data, isLoading, isError, refetch } = useEpisodeById(id)

    if (isLoading) return <DetailSkeleton />

    if (isError) return (
        <ErrorState
            message="No se pudo cargar el episodio."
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
                <div className="flex items-start justify-between gap-4">
                    <h1 className="text-2xl font-bold text-[var(--color-text)]">{data.name}</h1>
                    <span className="shrink-0 text-sm font-mono px-3 py-1 rounded-md bg-[var(--color-accent)]/10 text-[var(--color-accent)]">
                        {data.episode}
                    </span>
                </div>

                <div className="flex flex-col gap-3">
                    {[
                        { label: 'Fecha de emisión', value: data.air_date },
                        { label: 'Código', value: data.episode },
                        { label: 'Personajes', value: String(data.characters.length) },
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