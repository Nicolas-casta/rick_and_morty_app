import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Providers } from './providers'
import { Navbar } from '../design-system/organisms/Navbar'
import { CharactersPage } from '../features/characters/pages/CharactersPage'
import { CharacterDetailPage } from '../features/characters/pages/CharacterDetailPage'
import { LocationsPage } from '../features/locations/pages/LocationsPage'
import { LocationDetailPage } from '../features/locations/pages/LocationDetailPage'
import { EpisodesPage } from '../features/episodes/pages/EpisodesPage'
import { EpisodeDetailPage } from '../features/episodes/pages/EpisodeDetailPage'
import '../index.css'

function App() {
  const path = window.location.pathname

  const characterMatch = path.match(/^\/characters\/(\d+)$/)
  if (characterMatch) {
    const id = parseInt(characterMatch[1] ?? '0', 10)
    return <CharacterDetailPage id={id} />
  }

  const locationMatch = path.match(/^\/locations\/(\d+)$/)
  if (locationMatch) {
    const id = parseInt(locationMatch[1] ?? '0', 10)
    return <LocationDetailPage id={id} />
  }

  const episodeMatch = path.match(/^\/episodes\/(\d+)$/)
  if (episodeMatch) {
    const id = parseInt(episodeMatch[1] ?? '0', 10)
    return <EpisodeDetailPage id={id} />
  }

  if (path === '/locations') return <LocationsPage />
  if (path === '/episodes') return <EpisodesPage />

  return <CharactersPage />
}

const rootElement = document.getElementById('root')
if (!rootElement) throw new Error('Root element not found')

createRoot(rootElement).render(
  <StrictMode>
    <Providers>
      <Navbar />
      <App />
    </Providers>
  </StrictMode>
)