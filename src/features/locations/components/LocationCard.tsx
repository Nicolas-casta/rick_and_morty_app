import { motion } from 'framer-motion'
import type { Location } from '../schemas/location.schema'

interface LocationCardProps {
    location: Location
    onClick?: () => void
}

export function LocationCard({ location, onClick }: LocationCardProps) {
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
            aria-label={`Ver detalles de ${location.name}`}
            onKeyDown={e => e.key === 'Enter' && onClick?.()}
            className="cursor-pointer rounded-xl p-5 border border-[var(--color-border)] bg-[var(--color-bg-card)] hover:border-[var(--color-accent)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] flex flex-col gap-3"
        >
            <h3 className="font-semibold text-[var(--color-text)] truncate">{location.name}</h3>
            <div className="flex flex-col gap-1">
                <div className="flex items-center justify-between">
                    <span className="text-xs text-[var(--color-text-muted)] uppercase tracking-wide">Tipo</span>
                    <span className="text-xs text-[var(--color-text)] truncate max-w-[60%]">
                        {location.type || 'N/A'}
                    </span>
                </div>
                <div className="flex items-center justify-between">
                    <span className="text-xs text-[var(--color-text-muted)] uppercase tracking-wide">Dimensión</span>
                    <span className="text-xs text-[var(--color-text)] truncate max-w-[60%]">
                        {location.dimension || 'N/A'}
                    </span>
                </div>
                <div className="flex items-center justify-between">
                    <span className="text-xs text-[var(--color-text-muted)] uppercase tracking-wide">Residentes</span>
                    <span className="text-xs text-[var(--color-text)]">{location.residents.length}</span>
                </div>
            </div>
        </motion.article>
    )
}