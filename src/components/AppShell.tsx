import { NavLink, Outlet } from 'react-router-dom'
import { IconBulletin, IconHome, IconStar, IconUser, IconUsers } from './icons'

const nav = [
  { to: '/', label: 'Home', Icon: IconHome },
  { to: '/volunteer', label: 'Volunteer', Icon: IconUsers },
  { to: '/rewards', label: 'Rewards', Icon: IconStar },
  { to: '/feed', label: 'Wall', Icon: IconBulletin },
  { to: '/profile', label: 'Profile', Icon: IconUser },
]

export function AppShell() {
  return (
    <div className="app-grain min-h-dvh flex flex-col max-w-md mx-auto w-full bg-cream text-brown pb-[env(safe-area-inset-bottom)]">
      <header className="border-b-4 border-brown bg-maroon px-4 pt-[max(0.75rem,env(safe-area-inset-top))] pb-3">
        <div className="flex items-end justify-between gap-2">
          <div>
            <p className="font-display text-[10px] uppercase tracking-[0.35em] text-gold/90">De Anza Football</p>
            <h1 className="font-display text-3xl font-bold uppercase text-cream leading-none tracking-tight">
              SCORE
            </h1>
          </div>
          <div className="text-right">
            <p className="text-[10px] uppercase tracking-widest text-cream/70">Rep the Lions</p>
            <p className="font-display text-sm text-gold">Your impact, tracked</p>
          </div>
        </div>
      </header>

      <main className="flex-1 px-4 py-4">
        <Outlet />
      </main>

      <nav
        className="sticky bottom-0 border-t-4 border-brown bg-maroon-dark grid grid-cols-5 gap-0 text-[10px] uppercase font-display tracking-wide text-cream/70 pb-[env(safe-area-inset-bottom)]"
        aria-label="Main"
      >
        {nav.map(({ to, label, Icon }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            className={({ isActive }) =>
              `flex flex-col items-center justify-center py-2 gap-1 border-t-4 -mt-1 transition-colors ${
                isActive ? 'text-gold border-gold bg-maroon' : 'border-transparent hover:text-cream'
              }`
            }
          >
            <Icon className="h-6 w-6" />
            {label}
          </NavLink>
        ))}
      </nav>
    </div>
  )
}
