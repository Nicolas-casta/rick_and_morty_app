import { Input } from '../../../design-system/atoms/Input'
import { FilterBar } from '../../../design-system/molecules/FilterBar'
import type { useEpisodeFilters } from '../hooks/useEpisodes'

type FiltersProps = ReturnType<typeof useEpisodeFilters>

export function EpisodeFilters({
    filters,
    setName,
    setEpisode,
    setPage,
    resetFilters,
}: FiltersProps) {
    return (
        <FilterBar onReset={resetFilters}>
            <Input
                label="Nombre"
                id="ep-name"
                placeholder="Pilot, Rickmancing..."
                value={filters.name ?? ''}
                onChange={e => {
                    void setName(e.target.value)
                    void setPage(1)
                }}
            />
            <Input
                label="Código de episodio"
                id="ep-code"
                placeholder="S01E01, S02E05..."
                value={filters.episode ?? ''}
                onChange={e => {
                    void setEpisode(e.target.value)
                    void setPage(1)
                }}
            />
        </FilterBar>
    )
}