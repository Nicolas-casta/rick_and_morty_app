import { LocationGrid, LocationGridSkeleton } from '../components/LocationGrid'
import { LocationFilters } from '../components/LocationFilters'
import { Pagination } from '../../../design-system/molecules/Pagination'
import { ErrorState } from '../../../design-system/molecules/ErrorState'
import { useLocations } from '../hooks/useLocations'

export function LocationsPage() {
    const {
        data,
        isLoading,
        isError,
        refetch,
        filters,
        setPage,
        setName,
        setType,
        setDimension,
        resetFilters,
    } = useLocations()

    return (
        <main className="max-w-7xl mx-auto px-4 py-8 flex flex-col gap-6">
            <div className="flex flex-col gap-1">
                <h1 className="text-2xl font-bold text-[var(--color-text)]">Ubicaciones</h1>
                <p className="text-sm text-[var(--color-text-muted)]">
                    {data ? `${data.info.count} ubicaciones encontradas` : 'Explorando dimensiones...'}
                </p>
            </div>

            <LocationFilters
                filters={filters}
                setPage={setPage}
                setName={setName}
                setType={setType}
                setDimension={setDimension}
                resetFilters={resetFilters}
            />

            {isLoading && <LocationGridSkeleton />}

            {isError && (
                <ErrorState
                    message="No se pudieron cargar las ubicaciones. Verifica tu conexión."
                    onRetry={() => void refetch()}
                />
            )}

            {data && (
                <>
                    <LocationGrid
                        locations={data.results}
                        onSelect={id => window.location.href = `/locations/${id}`}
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