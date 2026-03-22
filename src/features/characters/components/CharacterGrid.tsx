import { motion } from 'framer-motion'
import { CharacterCard } from './CharacterCard'
import { Skeleton } from '../../../design-system/atoms/Skeleton'
import type { Character } from '../schemas/character.schema'

interface CharacterGridProps {
    characters: Character[]
    onSelect?: (id: number) => void
}

interface CharacterGridSkeletonProps {
    count?: number
}

export function CharacterGridSkeleton({ count = 20 }: CharacterGridSkeletonProps) {
    return (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {Array.from({ length: count }).map((_, i) => (
                <div key={i} className="rounded-xl overflow-hidden border border-[var(--color-border)]">
                    <Skeleton className="w-full aspect-square" />
                    <div className="p-3 flex flex-col gap-2">
                        <Skeleton className="h-4 w-3/4" />
                        <Skeleton className="h-3 w-1/2" />
                    </div>
                </div>
            ))}
        </div>
    )
}

export function CharacterGrid({ characters, onSelect }: CharacterGridProps) {
    return (
        <motion.div
            className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4"
            initial="hidden"
            animate="visible"
            variants={{
                hidden: {},
                visible: { transition: { staggerChildren: 0.04 } },
            }}
        >
            {characters.map(character => (
                <CharacterCard
                    key={character.id}
                    character={character}
                    onClick={() => onSelect?.(character.id)}
                />
            ))}
        </motion.div>
    )
}