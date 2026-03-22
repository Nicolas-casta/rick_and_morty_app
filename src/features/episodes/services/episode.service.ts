import { EpisodeSchema, EpisodesResponseSchema } from '../schemas/episode.schema'
import type { Episode, EpisodesResponse } from '../schemas/episode.schema'

const BASE_URL = 'https://rickandmortyapi.com/api/episode'

export interface EpisodeFilters {
    page?: number
    name?: string
    episode?: string
}

export async function fetchEpisodes(filters: EpisodeFilters = {}): Promise<EpisodesResponse> {
    const params = new URLSearchParams()

    if (filters.page) params.set('page', String(filters.page))
    if (filters.name) params.set('name', filters.name)
    if (filters.episode) params.set('episode', filters.episode)

    const res = await fetch(`${BASE_URL}?${params.toString()}`)

    if (!res.ok) throw new Error(`Error ${res.status}: No se pudieron cargar los episodios`)

    const data: unknown = await res.json()
    return EpisodesResponseSchema.parse(data)
}

export async function fetchEpisodeById(id: number): Promise<Episode> {
    const res = await fetch(`${BASE_URL}/${id}`)

    if (!res.ok) throw new Error(`Error ${res.status}: Episodio no encontrado`)

    const data: unknown = await res.json()
    return EpisodeSchema.parse(data)
}

export async function fetchEpisodesByIds(ids: number[]): Promise<Episode[]> {
    const res = await fetch(`${BASE_URL}/${ids.join(',')}`)

    if (!res.ok) throw new Error(`Error ${res.status}: No se pudieron cargar los episodios`)

    const data: unknown = await res.json()
    const result = Array.isArray(data) ? data : [data]
    return result.map(item => EpisodeSchema.parse(item))
}