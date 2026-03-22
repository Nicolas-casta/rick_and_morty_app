interface BadgeProps {
    label: string
    variant?: 'alive' | 'dead' | 'unknown' | 'default'
}

const variantStyles: Record<NonNullable<BadgeProps['variant']>, string> = {
    alive: 'bg-green-500/10 text-green-500 border-green-500/20',
    dead: 'bg-red-500/10 text-red-500 border-red-500/20',
    unknown: 'bg-zinc-500/10 text-zinc-400 border-zinc-500/20',
    default: 'bg-[var(--color-bg-secondary)] text-[var(--color-text-muted)] border-[var(--color-border)]',
}

export function Badge({ label, variant = 'default' }: BadgeProps) {
    return (
        <span
            className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium border ${variantStyles[variant]}`}
        >
            {(variant === 'alive' || variant === 'dead' || variant === 'unknown') && (
                <span
                    className={`w-1.5 h-1.5 rounded-full ${variant === 'alive' ? 'bg-green-500' :
                            variant === 'dead' ? 'bg-red-500' : 'bg-zinc-400'
                        }`}
                />
            )}
            {label}
        </span>
    )
}