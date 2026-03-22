import { useEffect, useState } from 'react'
import { Button } from '../atoms/Button'

export function Navbar() {
    const [dark, setDark] = useState(false)

    useEffect(() => {
        const saved = localStorage.getItem('theme')
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
        const isDark = saved ? saved === 'dark' : prefersDark
        setDark(isDark)
        document.documentElement.classList.toggle('dark', isDark)
    }, [])

    const toggleTheme = () => {
        setDark(prev => {
            const next = !prev
            document.documentElement.classList.toggle('dark', next)
            localStorage.setItem('theme', next ? 'dark' : 'light')
            return next
        })
    }

    const linkClass = "px-3 py-1.5 rounded-lg text-sm text-[var(--color-text-muted)] hover:text-[var(--color-text)] hover:bg-[var(--color-bg-secondary)] transition-colors"

    return (
        <header className="sticky top-0 z-50 border-b border-[var(--color-border)] bg-[var(--color-bg)]/80 backdrop-blur-sm">
            <nav
                className="max-w-7xl mx-auto px-4 h-14 flex items-center justify-between"
                aria-label="Navegación principal"
            >
                <div className="flex items-center gap-6">
                    <span className="font-bold text-[var(--color-accent)] tracking-tight">
                        Rick &amp; Morty
                    </span>
                    <div className="hidden sm:flex items-center gap-1">
                        <a href="/characters" className={linkClass}>Personajes</a>
                        <a href="/locations" className={linkClass}>Ubicaciones</a>
                        <a href="/episodes" className={linkClass}>Episodios</a>
                    </div>
                </div>

                <Button
                    variant="ghost"
                    size="sm"
                    onClick={toggleTheme}
                    aria-label={dark ? 'Activar modo claro' : 'Activar modo oscuro'}
                >
                    {dark ? '☀️' : '🌙'}
                </Button>
            </nav>
        </header>
    )
}