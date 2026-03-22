import { Input } from '../../../design-system/atoms/Input'
import { FilterBar } from '../../../design-system/molecules/FilterBar'
import type { useCharacterFilters } from '../hooks/useCharacters'

type FiltersProps = ReturnType<typeof useCharacterFilters>

export function CharacterFilters({
    filters,
    setName,
    setStatus,
    setSpecies,
    setType,
    setGender,
    setPage,
    resetFilters,
}: FiltersProps) {
    return (
        <FilterBar onReset={resetFilters}>
            <Input
                label="Nombre"
                id="name"
                placeholder="Rick, Morty..."
                value={filters.name ?? ''}
                onChange={e => {
                    void setName(e.target.value)
                    void setPage(1)
                }}
            />
            <div className="flex flex-col gap-1">
                <label htmlFor="status" className="text-xs font-medium text-[var(--color-text-muted)] uppercase tracking-wide">
                    Estado
                </label>
                <select
                    id="status"
                    value={filters.status ?? ''}
                    onChange={e => {
                        void setStatus(e.target.value)
                        void setPage(1)
                    }}
                    className="px-3 py-2 rounded-lg text-sm bg-[var(--color-bg-secondary)] border border-[var(--color-border)] text-[var(--color-text)] focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)]"
                >
                    <option value="">Todos</option>
                    <option value="Alive">Vivo</option>
                    <option value="Dead">Muerto</option>
                    <option value="unknown">Desconocido</option>
                </select>
            </div>
            <div className="flex flex-col gap-1">
                <label htmlFor="gender" className="text-xs font-medium text-[var(--color-text-muted)] uppercase tracking-wide">
                    Género
                </label>
                <select
                    id="gender"
                    value={filters.gender ?? ''}
                    onChange={e => {
                        void setGender(e.target.value)
                        void setPage(1)
                    }}
                    className="px-3 py-2 rounded-lg text-sm bg-[var(--color-bg-secondary)] border border-[var(--color-border)] text-[var(--color-text)] focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)]"
                >
                    <option value="">Todos</option>
                    <option value="Female">Femenino</option>
                    <option value="Male">Masculino</option>
                    <option value="Genderless">Sin género</option>
                    <option value="unknown">Desconocido</option>
                </select>
            </div>
            <Input
                label="Especie"
                id="species"
                placeholder="Human, Alien..."
                value={filters.species ?? ''}
                onChange={e => {
                    void setSpecies(e.target.value)
                    void setPage(1)
                }}
            />
            <Input
                label="Tipo"
                id="type"
                placeholder="Parasite, Robot..."
                value={filters.type ?? ''}
                onChange={e => {
                    void setType(e.target.value)
                    void setPage(1)
                }}
            />
        </FilterBar>
    )
}