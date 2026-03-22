import { useQuery } from '@tanstack/react-query'
import { useQueryState, parseAsInteger, parseAsString } from 'nuqs'
import {
    fetchEpisodes,
    fetchEpisodeById,
    fetchEpisodesByIds,
} from '../services/episode.service'

export function useEpisodeFilters() {
    const [page, setPage] = useQueryState('page', parseAsInteger.withDefault(1))
    const [name, setName] = useQueryState('name', parseAsString.withDefault(''))
    const [episode, setEpisode] = useQueryState('episode', parseAsString.withDefault(''))

    const resetFilters = () => {
        void setPage(1)
        void setName('')
        void setEpisode('')
    }

    return {
        filters: { page, name, episode },
        setPage,
        setName,
        setEpisode,
        resetFilters,
    }
}

export function useEpisodes() {
    const { filters, ...rest } = useEpisodeFilters()

    const query = useQuery({
        queryKey: ['episodes', filters],
        queryFn: () => fetchEpisodes(filters),
    })

    return { ...query, filters, ...rest }
}

export function useEpisodeById(id: number) {
    return useQuery({
        queryKey: ['episode', id],
        queryFn: () => fetchEpisodeById(id),
        enabled: id > 0,
    })
}

export function useEpisodesByIds(ids: number[]) {
    return useQuery({
        queryKey: ['episodes', 'multi', ids],
        queryFn: () => fetchEpisodesByIds(ids),
        enabled: ids.length > 0,
    })
}