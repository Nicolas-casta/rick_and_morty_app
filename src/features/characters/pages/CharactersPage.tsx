import { CharacterGrid, CharacterGridSkeleton } from '../components/CharacterGrid'
import { CharacterFilters } from '../components/CharacterFilters'
import { Pagination } from '../../../design-system/molecules/Pagination'
import { ErrorState } from '../../../design-system/molecules/ErrorState'
import { useCharacters } from '../hooks/useCharacters'

export function CharactersPage() {
    const {
        data,
        isLoading,
        isError,
        refetch,
        filters,
        setPage,
        setName,
        setStatus,
        setSpecies,
        setType,
        setGender,
        resetFilters,
    } = useCharacters()

    return (
        <main className="max-w-7xl mx-auto px-4 py-8 flex flex-col gap-6">
            <div className="flex flex-col gap-1">
                <h1 className="text-2xl font-bold text-[var(--color-text)]">Personajes</h1>
                <p className="text-sm text-[var(--color-text-muted)]">
                    {data ? `${data.info.count} personajes encontrados` : 'Explorando el universo...'}
                </p>
            </div>

            <CharacterFilters
                filters={filters}
                setPage={setPage}
                setName={setName}
                setStatus={setStatus}
                setSpecies={setSpecies}
                setType={setType}
                setGender={setGender}
                resetFilters={resetFilters}
            />

            {isLoading && <CharacterGridSkeleton />}

            {isError && (
                <ErrorState
                    message="No se pudieron cargar los personajes. Verifica tu conexión."
                    onRetry={() => void refetch()}
                />
            )}

            {data && (
                <>
                    <CharacterGrid
                        characters={data.results}
                        onSelect={id => window.location.href = `/characters/${id}`}
                    />
                    <Pagination
                        currentPage={filters.page ?? 1}
                        totalPages={data.info.pages}
                        onNext={() => void setPage((filters.page ?? 1) + 1)}
                        onPrev={() => void setPage((filters.page ?? 1) - 1)}
                    />
                </>
            )}
        </main>
    )
}