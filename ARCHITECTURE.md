# Architecture

## Flujo de datos
```mermaid
flowchart TD
    A[Usuario] -->|interacción| B[Página / Componente]
    B -->|llama| C[Custom Hook]
    C -->|useQuery| D[TanStack Query]
    D -->|cache miss| E[Service Function]
    E -->|fetch| F[Rick & Morty API]
    F -->|JSON| G[Zod Schema]
    G -->|datos validados| D
    D -->|datos cacheados| C
    C -->|estado reactivo| B
    B -->|renderiza| A

    H[nuqs] -->|lee/escribe URL| C
```

## Estructura de carpetas
```mermaid
graph TD
    SRC[src/]
    SRC --> APP[app/]
    SRC --> DS[design-system/]
    SRC --> FEAT[features/]

    APP --> MAIN[main.tsx]
    APP --> PROV[providers.tsx]

    DS --> ATOMS[atoms/]
    DS --> MOL[molecules/]
    DS --> ORG[organisms/]
    DS --> TOK[tokens.css]

    FEAT --> CHAR[characters/]
    FEAT --> LOC[locations/]
    FEAT --> EP[episodes/]

    CHAR --> CS[schemas/]
    CHAR --> CSV[services/]
    CHAR --> CH[hooks/]
    CHAR --> CC[components/]
    CHAR --> CP[pages/]
```

## Capas y responsabilidades

| Capa | Archivos | Responsabilidad |
|------|----------|-----------------|
| Schema | `*.schema.ts` | Definir tipos y validar con Zod |
| Service | `*.service.ts` | Llamadas a la API, manejo de errores HTTP |
| Hook | `use*.ts` | TanStack Query + nuqs, lógica de negocio |
| Component | `components/` | UI pura, recibe props, sin fetch |
| Page | `pages/` | Composición de componentes, consume hooks |

## Reglas de dependencia
```
pages → components → atoms/molecules
pages → hooks → services → schemas
```

- Las capas superiores pueden importar de capas inferiores
- Las capas inferiores nunca importan de capas superiores
- Los componentes nunca importan services directamente
- Los services nunca importan hooks