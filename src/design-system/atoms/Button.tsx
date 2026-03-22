import { ButtonHTMLAttributes } from 'react'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'ghost' | 'outline'
    size?: 'sm' | 'md'
}

const variantStyles = {
    primary: 'bg-[var(--color-accent)] hover:bg-[var(--color-accent-hover)] text-white',
    ghost: 'bg-transparent hover:bg-[var(--color-bg-secondary)] text-[var(--color-text-muted)]',
    outline: 'bg-transparent border border-[var(--color-border)] hover:border-[var(--color-accent)] text-[var(--color-text)]',
}

const sizeStyles = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2 text-sm',
}

export function Button({
    variant = 'primary',
    size = 'md',
    className = '',
    children,
    ...props
}: ButtonProps) {
    return (
        <button
            className={`inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] disabled:opacity-50 disabled:cursor-not-allowed ${variantStyles[variant]} ${sizeStyles[size]} ${className}`}
            {...props}
        >
            {children}
        </button>
    )
}