import { motion } from 'framer-motion'
import { LocationCard } from './LocationCard'
import { Skeleton } from '../../../design-system/atoms/Skeleton'
import type { Location } from '../schemas/location.schema'

interface LocationGridProps {
    locations: Location[]
    onSelect?: (id: number) => void
}

export function LocationGridSkeleton({ count = 20 }: { count?: number }) {
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {Array.from({ length: count }).map((_, i) => (
                <div key={i} className="rounded-xl border border-[var(--color-border)] p-5 flex flex-col gap-3">
                    <Skeleton className="h-5 w-3/4" />
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-2/3" />
                </div>
            ))}
        </div>
    )
}

export function LocationGrid({ locations, onSelect }: LocationGridProps) {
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
            {locations.map(location => (
                <LocationCard
                    key={location.id}
                    location={location}
                    onClick={() => onSelect?.(location.id)}
                />
            ))}
        </motion.div>
    )
}