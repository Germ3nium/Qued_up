import { createBrowserRouter } from 'react-router'
import { BusinessLayout } from '../layouts/BusinessLayout'
import { CustomerLayout } from '../layouts/CustomerLayout'
import { BusinessSettingsPage } from '../pages/business/BusinessSettingsPage'
import { BusinessSignupPage } from '../pages/business/BusinessSignupPage'
import { CartPage } from '../pages/customer/CartPage'
import { CheckoutPage } from '../pages/customer/CheckoutPage'
import { MenuPage } from '../pages/customer/MenuPage'
import { OrderStatusPage } from '../pages/customer/OrderStatusPage'
import { NotFoundPage } from '../pages/NotFoundPage'

export const router = createBrowserRouter([
  {
    // Customer ordering, served on each business's subdomain
    element: <CustomerLayout />,
    children: [
      { index: true, element: <MenuPage /> },
      { path: 'cart', element: <CartPage /> },
      { path: 'checkout', element: <CheckoutPage /> },
      { path: 'orders/:orderId', element: <OrderStatusPage /> },
    ],
  },
  {
    // Business owner screens
    path: 'business',
    element: <BusinessLayout />,
    children: [
      { path: 'signup', element: <BusinessSignupPage /> },
      { path: 'settings', element: <BusinessSettingsPage /> },
    ],
  },
  { path: '*', element: <NotFoundPage /> },
])
