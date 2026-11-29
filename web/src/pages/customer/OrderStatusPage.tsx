import { useParams } from 'react-router'

export function OrderStatusPage() {
  const { orderId } = useParams()
  return (
    <section>
      <h1 className="text-2xl font-bold">Order {orderId}</h1>
      <p className="mt-2 text-ink-muted">Week 5: live status updates over SignalR.</p>
    </section>
  )
}
