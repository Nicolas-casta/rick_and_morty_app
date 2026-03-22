import { CharacterSchema, CharactersResponseSchema } from '../schemas/character.schema'
import type { CharactersResponse, Character } from '../schemas/character.schema'

const BASE_URL = 'https://rickandmortyapi.com/api/character'

export interface CharacterFilters {
    page?: number
    name?: string
    status?: string
    species?: string
    type?: string
    gender?: string
}

export async function fetchCharacters(filters: CharacterFilters = {}): Promise<CharactersResponse> {
    const params = new URLSearchParams()

    if (filters.page) params.set('page', String(filters.page))
    if (filters.name) params.set('name', filters.name)
    if (filters.status) params.set('status', filters.status)
    if (filters.species) params.set('species', filters.species)
    if (filters.type) params.set('type', filters.type)
    if (filters.gender) params.set('gender', filters.gender)

    const res = await fetch(`${BASE_URL}?${params.toString()}`)

    if (!res.ok) throw new Error(`Error ${res.status}: No se pudieron cargar los personajes`)

    const data: unknown = await res.json()
    return CharactersResponseSchema.parse(data)
}

export async function fetchCharacterById(id: number): Promise<Character> {
    const res = await fetch(`${BASE_URL}/${id}`)

    if (!res.ok) throw new Error(`Error ${res.status}: Personaje no encontrado`)

    const data: unknown = await res.json()
    return CharacterSchema.parse(data)
}

export async function fetchCharactersByIds(ids: number[]): Promise<Character[]> {
    const res = await fetch(`${BASE_URL}/${ids.join(',')}`)

    if (!res.ok) throw new Error(`Error ${res.status}: No se pudieron cargar los personajes`)

    const data: unknown = await res.json()
    const result = Array.isArray(data) ? data : [data]
    return result.map(item => CharacterSchema.parse(item))
}