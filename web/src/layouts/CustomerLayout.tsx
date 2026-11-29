import { Link, NavLink, Outlet } from 'react-router'

export function CustomerLayout() {
  return (
    <div className="mx-auto flex min-h-dvh max-w-lg flex-col">
      <header className="sticky top-0 z-10 flex items-center justify-between bg-brand px-4 py-3 text-brand-contrast">
        <Link to="/" className="text-lg font-bold">
          Qued Up
        </Link>
        <NavLink to="/cart" className="rounded-full bg-white/15 px-3 py-1 text-sm font-medium">
          Cart
        </NavLink>
      </header>
      <main className="flex-1 px-4 py-6">
        <Outlet />
      </main>
    </div>
  )
}
