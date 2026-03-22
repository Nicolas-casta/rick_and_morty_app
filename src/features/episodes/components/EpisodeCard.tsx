import { motion } from 'framer-motion'
import type { Episode } from '../schemas/episode.schema'

interface EpisodeCardProps {
    episode: Episode
    onClick?: () => void
}

export function EpisodeCard({ episode, onClick }: EpisodeCardProps) {
    return (
        <motion.article
            layout
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            whileHover={{ y: -4 }}
            transition={{ duration: 0.2 }}
            onClick={onClick}
            tabIndex={0}
            role="button"
            aria-label={`Ver detalles de ${episode.name}`}
            onKeyDown={e => e.key === 'Enter' && onClick?.()}
            className="cursor-pointer rounded-xl p-5 border border-[var(--color-border)] bg-[var(--color-bg-card)] hover:border-[var(--color-accent)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] flex flex-col gap-3"
        >
            <div className="flex items-start justify-between gap-2">
                <h3 className="font-semibold text-[var(--color-text)] leading-tight">{episode.name}</h3>
                <span className="shrink-0 text-xs font-mono px-2 py-1 rounded-md bg-[var(--color-accent)]/10 text-[var(--color-accent)]">
                    {episode.episode}
                </span>
            </div>
            <div className="flex flex-col gap-1">
                <div className="flex items-center justify-between">
                    <span className="text-xs text-[var(--color-text-muted)] uppercase tracking-wide">
                        Fecha de emisión
                    </span>
                    <span className="text-xs text-[var(--color-text)]">{episode.air_date}</span>
                </div>
                <div className="flex items-center justify-between">
                    <span className="text-xs text-[var(--color-text-muted)] uppercase tracking-wide">
                        Personajes
                    </span>
                    <span className="text-xs text-[var(--color-text)]">{episode.characters.length}</span>
                </div>
            </div>
        </motion.article>
    )
}