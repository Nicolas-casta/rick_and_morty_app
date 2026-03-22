import { motion } from 'framer-motion'
import { EpisodeCard } from './EpisodeCard'
import { Skeleton } from '../../../design-system/atoms/Skeleton'
import type { Episode } from '../schemas/episode.schema'

interface EpisodeGridProps {
    episodes: Episode[]
    onSelect?: (id: number) => void
}

export function EpisodeGridSkeleton({ count = 20 }: { count?: number }) {
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {Array.from({ length: count }).map((_, i) => (
                <div key={i} className="rounded-xl border border-[var(--color-border)] p-5 flex flex-col gap-3">
                    <Skeleton className="h-5 w-3/4" />
                    <Skeleton className="h-4 w-1/3" />
                    <Skeleton className="h-4 w-full" />
                </div>
            ))}
        </div>
    )
}

export function EpisodeGrid({ episodes, onSelect }: EpisodeGridProps) {
    return (
        <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4"
            initial="hidden"
            animate="visible"
            variants={{
                hidden: {},
                visible: { transition: { staggerChildren: 0.04 } },
            }}
        >
            {episodes.map(episode => (
                <EpisodeCard
                    key={episode.id}
                    episode={episode}
                    onClick={() => onSelect?.(episode.id)}
                />
            ))}
        </motion.div>
    )
}