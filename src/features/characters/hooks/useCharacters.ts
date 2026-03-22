import { useQuery } from '@tanstack/react-query'
import { useQueryState, parseAsInteger, parseAsString } from 'nuqs'
import {
    fetchCharacters,
    fetchCharacterById,
    fetchCharactersByIds,
} from '../services/character.service'

export function useCharacterFilters() {
    const [page, setPage] = useQueryState('page', parseAsInteger.withDefault(1))
    const [name, setName] = useQueryState('name', parseAsString.withDefault(''))
    const [status, setStatus] = useQueryState('status', parseAsString.withDefault(''))
    const [species, setSpecies] = useQueryState('species', parseAsString.withDefault(''))
    const [type, setType] = useQueryState('type', parseAsString.withDefault(''))
    const [gender, setGender] = useQueryState('gender', parseAsString.withDefault(''))

    const resetFilters = () => {
        void setPage(1)
        void setName('')
        void setStatus('')
        void setSpecies('')
        void setType('')
        void setGender('')
    }

    return {
        filters: { page, name, status, species, type, gender },
        setPage,
        setName,
        setStatus,
        setSpecies,
        setType,
        setGender,
        resetFilters,
    }
}

export function useCharacters() {
    const { filters, ...rest } = useCharacterFilters()

    const query = useQuery({
        queryKey: ['characters', filters],
        queryFn: () => fetchCharacters(filters),
    })

    return { ...query, filters, ...rest }
}

export function useCharacterById(id: number) {
    return useQuery({
        queryKey: ['character', id],
        queryFn: () => fetchCharacterById(id),
        enabled: id > 0,
    })
}

export function useCharactersByIds(ids: number[]) {
    return useQuery({
        queryKey: ['characters', 'multi', ids],
        queryFn: () => fetchCharactersByIds(ids),
        enabled: ids.length > 0,
    })
}