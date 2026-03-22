import { motion } from 'framer-motion'
import { Badge } from '../../../design-system/atoms/Badge'
import type { Character, CharacterStatus } from '../schemas/character.schema'

interface CharacterCardProps {
    character: Character
    onClick?: () => void
}

function getStatusVariant(status: CharacterStatus) {
    if (status === 'Alive') return 'alive'
    if (status === 'Dead') return 'dead'
    return 'unknown'
}

export function CharacterCard({ character, onClick }: CharacterCardProps) {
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
            aria-label={`Ver detalles de ${character.name}`}
            onKeyDown={e => e.key === 'Enter' && onClick?.()}
            className="cursor-pointer rounded-xl overflow-hidden border border-[var(--color-border)] bg-[var(--color-bg-card)] hover:border-[var(--color-accent)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]"
        >
            <img
                src={character.image}
                alt={character.name}
                className="w-full aspect-square object-cover"
                loading="lazy"
            />
            <div className="p-3 flex flex-col gap-2">
                <h3 className="font-semibold text-[var(--color-text)] truncate">
                    {character.name}
                </h3>
                <div className="flex items-center justify-between gap-2">
                    <Badge
                        label={character.status}
                        variant={getStatusVariant(character.status)}
                    />
                    <span className="text-xs text-[var(--color-text-muted)] truncate">
                        {character.species}
                    </span>
                </div>
                <p className="text-xs text-[var(--color-text-muted)] truncate">
                    {character.location.name}
                </p>
            </div>
        </motion.article>
    )
}