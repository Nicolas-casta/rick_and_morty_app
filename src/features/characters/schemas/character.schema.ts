import { z } from 'zod'

export const CharacterStatusSchema = z.enum(['Alive', 'Dead', 'unknown'])
export const CharacterGenderSchema = z.enum(['Female', 'Male', 'Genderless', 'unknown'])

export const CharacterSchema = z.object({
    id: z.number(),
    name: z.string(),
    status: CharacterStatusSchema,
    species: z.string(),
    type: z.string(),
    gender: CharacterGenderSchema,
    origin: z.object({ name: z.string(), url: z.string() }),
    location: z.object({ name: z.string(), url: z.string() }),
    image: z.string().url(),
    episode: z.array(z.string()),
    url: z.string(),
    created: z.string(),
})

export const PaginationInfoSchema = z.object({
    count: z.number(),
    pages: z.number(),
    next: z.string().url().nullable(),
    prev: z.string().url().nullable(),
})

export const CharactersResponseSchema = z.object({
    info: PaginationInfoSchema,
    results: z.array(CharacterSchema),
})

export type Character = z.infer<typeof CharacterSchema>
export type CharactersResponse = z.infer<typeof CharactersResponseSchema>
export type CharacterStatus = z.infer<typeof CharacterStatusSchema>
export type CharacterGender = z.infer<typeof CharacterGenderSchema>