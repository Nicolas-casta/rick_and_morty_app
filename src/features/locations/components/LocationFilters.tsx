import { Input } from '../../../design-system/atoms/Input'
import { FilterBar } from '../../../design-system/molecules/FilterBar'
import type { useLocationFilters } from '../hooks/useLocations'

type FiltersProps = ReturnType<typeof useLocationFilters>

export function LocationFilters({
    filters,
    setName,
    setType,
    setDimension,
    setPage,
    resetFilters,
}: FiltersProps) {
    return (
        <FilterBar onReset={resetFilters}>
            <Input
                label="Nombre"
                id="loc-name"
                placeholder="Earth, Citadel..."
                value={filters.name ?? ''}
                onChange={e => {
                    void setName(e.target.value)
                    void setPage(1)
                }}
            />
            <Input
                label="Tipo"
                id="loc-type"
                placeholder="Planet, Microverse..."
                value={filters.type ?? ''}
                onChange={e => {
                    void setType(e.target.value)
                    void setPage(1)
                }}
            />
            <Input
                label="Dimensión"
                id="loc-dimension"
                placeholder="Dimension C-137..."
                value={filters.dimension ?? ''}
                onChange={e => {
                    void setDimension(e.target.value)
                    void setPage(1)
                }}
            />
        </FilterBar>
    )
}