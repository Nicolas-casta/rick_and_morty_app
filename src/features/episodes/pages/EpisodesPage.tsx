import { EpisodeGrid, EpisodeGridSkeleton } from '../components/EpisodeGrid'
import { EpisodeFilters } from '../components/EpisodeFilters'
import { Pagination } from '../../../design-system/molecules/Pagination'
import { ErrorState } from '../../../design-system/molecules/ErrorState'
import { useEpisodes } from '../hooks/useEpisodes'

export function EpisodesPage() {
    const {
        data,
        isLoading,
        isError,
        refetch,
        filters,
        setPage,
        setName,
        setEpisode,
        resetFilters,
    } = useEpisodes()

    return (
        <main className="max-w-7xl mx-auto px-4 py-8 flex flex-col gap-6">
            <div className="flex flex-col gap-1">
                <h1 className="text-2xl font-bold text-[var(--color-text)]">Episodios</h1>
                <p className="text-sm text-[var(--color-text-muted)]">
                    {data ? `${data.info.count} episodios encontrados` : 'Cargando episodios...'}
                </p>
            </div>

            <EpisodeFilters
                filters={filters}
                setPage={setPage}
                setName={setName}
                setEpisode={setEpisode}
                resetFilters={resetFilters}
            />

            {isLoading && <EpisodeGridSkeleton />}

            {isError && (
                <ErrorState
                    message="No se pudieron cargar los episodios. Verifica tu conexión."
                    onRetry={() => void refetch()}
                />
            )}

            {data && (
                <>
                    <EpisodeGrid
                        episodes={data.results}
                        onSelect={id => window.location.href = `/episodes/${id}`}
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