# Rick & Morty App

Aplicación web completa que consume la [Rick and Morty API](https://rickandmortyapi.com/documentation), construida con React 19, TypeScript 5 strict y arquitectura de módulos por feature.

## Stack

- **React 19** + **TypeScript 5** (strict mode)
- **TanStack Query v5** — data fetching y caché
- **TanStack Router** — enrutamiento type-safe
- **nuqs** — filtros persistentes en URL
- **Zod** — validación de datos de la API
- **Tailwind CSS** — estilos utility-first
- **Framer Motion** — animaciones

## Correr el proyecto
```bash
pnpm install
pnpm dev
```

## Mapa de rutas

| Ruta | Descripción |
|------|-------------|
| `/characters` | Lista de personajes con filtros |
| `/characters/:id` | Detalle de un personaje |
| `/locations` | Lista de ubicaciones con filtros |
| `/locations/:id` | Detalle de una ubicación |
| `/episodes` | Lista de episodios con filtros |
| `/episodes/:id` | Detalle de un episodio |

## Decisiones arquitectónicas

### Clean Architecture
La UI nunca llama a `fetch` directamente. Toda petición sigue el flujo:
```
Componente → Hook (TanStack Query) → Service → API
```

### Feature modules
Cada recurso de la API tiene su propio módulo aislado en `src/features/`:
```
features/
├── characters/   schemas · services · hooks · components · pages
├── locations/    schemas · services · hooks · components · pages
└── episodes/     schemas · services · hooks · components · pages
```

### Atomic Design
El design system en `src/design-system/` sigue la jerarquía:
```
atoms/      Button · Badge · Input · Skeleton · Spinner
molecules/  FilterBar · Pagination · ErrorState
organisms/  Navbar
```

### Validación con Zod
Ningún dato de la API entra al estado de la aplicación sin pasar por su schema Zod correspondiente. Si la API cambia su contrato, Zod lanza un error claro en lugar de propagar datos incorrectos.

### Filtros en URL con nuqs
Todos los filtros de búsqueda se persisten en la URL mediante `nuqs`. Esto permite compartir búsquedas específicas y mantener el estado al recargar la página.

### Tokens CSS para temas
El sistema de colores usa variables CSS definidas en `src/design-system/tokens.css`. El dark mode se activa añadiendo la clase `.dark` al `<html>`, con transición animada entre temas.