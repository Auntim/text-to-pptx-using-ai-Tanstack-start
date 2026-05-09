import { Button } from '#/components/ui/button'
import { Switch } from '#/components/ui/switch'
import { Toggle } from '#/components/ui/toggle'
import { authClient } from '#/lib/auth-client'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/')({ component: Home })

function Home() {
  const { data } = authClient.useSession()
  console.log(data)

  return (
    <div className="p-8">
      <h1 className="text-4xl font-bold">Welcome to {data?.user.name} ✌️ </h1>
      <p className="mt-4 text-lg">
        Edit <code>src/routes/index.tsx</code> to get started.
      </p>

      <div>
        <Button variant="default">Click me</Button>
      </div>

    </div>
  )
}
