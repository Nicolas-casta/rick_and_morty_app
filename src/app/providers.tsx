import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { NuqsAdapter } from 'nuqs/adapters/react'
import { ReactNode, useState } from 'react'

interface ProvidersProps {
    children: ReactNode
}

export function Providers({ children }: ProvidersProps) {
    const [queryClient] = useState(
        () =>
            new QueryClient({
                defaultOptions: {
                    queries: {
                        staleTime: 1000 * 60 * 5,
                        retry: 2,
                    },
                },
            })
    )

    return (
        <NuqsAdapter>
            <QueryClientProvider client={queryClient}>
                {children}
            </QueryClientProvider>
        </NuqsAdapter>
    )
}