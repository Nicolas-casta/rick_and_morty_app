import { useCharacterById } from '../hooks/useCharacters'
import { Badge } from '../../../design-system/atoms/Badge'
import { Skeleton } from '../../../design-system/atoms/Skeleton'
import { ErrorState } from '../../../design-system/molecules/ErrorState'
import { motion } from 'framer-motion'
import type { CharacterStatus } from '../schemas/character.schema'

interface CharacterDetailPageProps {
    id: number
}

function getStatusVariant(status: CharacterStatus) {
    if (status === 'Alive') return 'alive'
    if (status === 'Dead') return 'dead'
    return 'unknown'
}

function DetailSkeleton() {
    return (
        <div className="max-w-2xl mx-auto px-4 py-8 flex flex-col gap-6">
            <Skeleton className="h-8 w-48" />
            <div className="flex flex-col sm:flex-row gap-6">
                <Skeleton className="w-full sm:w-64 aspect-square rounded-xl" />
                <div className="flex flex-col gap-3 flex-1">
                    {Array.from({ length: 6 }).map((_, i) => (
                        <Skeleton key={i} className="h-4 w-full" />
                    ))}
                </div>
            </div>
        </div>
    )
}

export function CharacterDetailPage({ id }: CharacterDetailPageProps) {
    const { data, isLoading, isError, refetch } = useCharacterById(id)

    if (isLoading) return <DetailSkeleton />

    if (isError) return (
        <ErrorState
            message="No se pudo cargar el personaje."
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

            <div className="flex flex-col sm:flex-row gap-6 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-card)] overflow-hidden">
                <img
                    src={data.image}
                    alt={data.name}
                    className="w-full sm:w-64 aspect-square object-cover"
                />
                <div className="p-5 flex flex-col gap-3">
                    <h1 className="text-2xl font-bold text-[var(--color-text)]">{data.name}</h1>
                    <Badge label={data.status} variant={getStatusVariant(data.status)} />

                    <div className="flex flex-col gap-2 mt-2">
                        {[
                            { label: 'Especie', value: data.species },
                            { label: 'Tipo', value: data.type || 'N/A' },
                            { label: 'Género', value: data.gender },
                            { label: 'Origen', value: data.origin.name },
                            { label: 'Última ubicación', value: data.location.name },
                            { label: 'Episodios', value: String(data.episode.length) },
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
            </div>
        </motion.main>
    )
}