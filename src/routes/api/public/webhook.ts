import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/api/public/webhook')({
  loader: async () => {
    return { status: 'This is a public API endpoint. Use POST to interact.' }
  }
})



