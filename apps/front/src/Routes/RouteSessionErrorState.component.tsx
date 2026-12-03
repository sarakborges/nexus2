import { RequestState } from '@/Components'

type RouteSessionErrorStateProps = {
  onRetry: () => void
}

export function RouteSessionErrorState({
  onRetry
}: RouteSessionErrorStateProps) {
  return (
    <main className="account-page">
      <section className="account-card">
        <RequestState isError onRetry={onRetry} />
      </section>
    </main>
  )
}
