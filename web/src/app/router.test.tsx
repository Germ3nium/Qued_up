import { screen } from '@testing-library/react'
import { renderRoute } from '../test/renderWithProviders'
import { router } from './router'

describe('routes', () => {
  it('shows the menu at /', async () => {
    renderRoute(router.routes, '/')
    expect(await screen.findByRole('heading', { name: 'Menu' })).toBeInTheDocument()
  })

  it('shows the order status page with its id', async () => {
    renderRoute(router.routes, '/orders/42')
    expect(await screen.findByRole('heading', { name: 'Order 42' })).toBeInTheDocument()
  })
})
