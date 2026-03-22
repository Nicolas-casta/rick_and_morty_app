import { useQuery } from '@tanstack/react-query'
import { useQueryState, parseAsInteger, parseAsString } from 'nuqs'
import {
    fetchLocations,
    fetchLocationById,
    fetchLocationsByIds,
} from '../services/location.service'

export function useLocationFilters() {
    const [page, setPage] = useQueryState('page', parseAsInteger.withDefault(1))
    const [name, setName] = useQueryState('name', parseAsString.withDefault(''))
    const [type, setType] = useQueryState('type', parseAsString.withDefault(''))
    const [dimension, setDimension] = useQueryState('dimension', parseAsString.withDefault(''))

    const resetFilters = () => {
        void setPage(1)
        void setName('')
        void setType('')
        void setDimension('')
    }

    return {
        filters: { page, name, type, dimension },
        setPage,
        setName,
        setType,
        setDimension,
        resetFilters,
    }
}

export function useLocations() {
    const { filters, ...rest } = useLocationFilters()

    const query = useQuery({
        queryKey: ['locations', filters],
        queryFn: () => fetchLocations(filters),
    })

    return { ...query, filters, ...rest }
}

export function useLocationById(id: number) {
    return useQuery({
        queryKey: ['location', id],
        queryFn: () => fetchLocationById(id),
        enabled: id > 0,
    })
}

export function useLocationsByIds(ids: number[]) {
    return useQuery({
        queryKey: ['locations', 'multi', ids],
        queryFn: () => fetchLocationsByIds(ids),
        enabled: ids.length > 0,
    })
}