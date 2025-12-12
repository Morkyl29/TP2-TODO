import { createRootRoute, Link, Outlet } from '@tanstack/react-router'

export const Route = createRootRoute({
  component: Layout,
})

function Layout() {
  return (
    <div className="layout">
      <header className="header">
        <div className="header__container">
          <nav className="header__nav">
            <ul className="header__nav-list">
              <li className="header__nav-item">
                <Link
                  to="/"
                  className="header__nav-link"
                  activeProps={{
                    className: 'header__nav-link--active',
                  }}
                >
                  Liste des tâches
                </Link>
              </li>
              <li className="header__nav-item">
                <Link
                  to="/stats"
                  className="header__nav-link"
                  activeProps={{
                    className: 'header__nav-link--active',
                  }}
                >
                  Statistique
                </Link>
              </li>
            </ul>
          </nav>
        </div>
      </header>

      <main className="main-content">
        <Outlet />
      </main>
    </div>
  )
}
