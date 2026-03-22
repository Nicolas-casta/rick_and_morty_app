import { LocationSchema, LocationsResponseSchema } from '../schemas/location.schema'
import type { Location, LocationsResponse } from '../schemas/location.schema'

const BASE_URL = 'https://rickandmortyapi.com/api/location'

export interface LocationFilters {
    page?: number
    name?: string
    type?: string
    dimension?: string
}

export async function fetchLocations(filters: LocationFilters = {}): Promise<LocationsResponse> {
    const params = new URLSearchParams()

    if (filters.page) params.set('page', String(filters.page))
    if (filters.name) params.set('name', filters.name)
    if (filters.type) params.set('type', filters.type)
    if (filters.dimension) params.set('dimension', filters.dimension)

    const res = await fetch(`${BASE_URL}?${params.toString()}`)

    if (!res.ok) throw new Error(`Error ${res.status}: No se pudieron cargar las ubicaciones`)

    const data: unknown = await res.json()
    return LocationsResponseSchema.parse(data)
}

export async function fetchLocationById(id: number): Promise<Location> {
    const res = await fetch(`${BASE_URL}/${id}`)

    if (!res.ok) throw new Error(`Error ${res.status}: Ubicación no encontrada`)

    const data: unknown = await res.json()
    return LocationSchema.parse(data)
}

export async function fetchLocationsByIds(ids: number[]): Promise<Location[]> {
    const res = await fetch(`${BASE_URL}/${ids.join(',')}`)

    if (!res.ok) throw new Error(`Error ${res.status}: No se pudieron cargar las ubicaciones`)

    const data: unknown = await res.json()
    const result = Array.isArray(data) ? data : [data]
    return result.map(item => LocationSchema.parse(item))
}