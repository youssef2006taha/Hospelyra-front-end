import {
  Building2,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  CreditCard,
  Files,
  LayoutDashboard,
  Settings,
  UserRound,
  UsersRound,
  X,
} from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { NavLink } from 'react-router-dom';
import {
  closeSidebar,
  toggleLabels,
} from '../../features/app/layout/layoutSlice.js';

const linkIcons = {
  overview: LayoutDashboard,
  employees: UsersRound,
  patients: UserRound,
  sessions: CalendarDays,
  documents: Files,
  subscription: CreditCard,
  profile: Building2,
  settings: Settings,
};

function Sidebar({ data }) {
  const { sidebarMode, hideSidebar, showLabels } = useSelector((state) => state.layout);
  const dir = useSelector((state) => state.lang.dir);
  const dispatch = useDispatch();
  const isRtl = dir === 'rtl';

  const position =
    sidebarMode === 'full'
      ? 'sticky top-0 w-[270px] px-5 pb-6'
      : sidebarMode === 'mini'
        ? 'sticky top-0 w-[84px] px-2.5 pb-4'
        : `fixed top-0 ${isRtl ? 'right-0' : 'left-0'} w-[270px] px-5 pb-6 ${
            hideSidebar
              ? isRtl
                ? 'translate-x-full'
                : '-translate-x-full'
              : 'translate-x-0'
          }`;

  return (
    <aside
      className={`z-30 flex h-screen shrink-0 flex-col justify-between border-border bg-bg-sidebar transition-transform duration-200 ${
        sidebarMode === 'full' ? (isRtl ? 'border-l' : 'border-r') : ''
      } ${position}`}
    >
      <div className={`flex w-full flex-col ${sidebarMode === 'mini' ? 'items-center' : ''}`}>
        <div className={`flex h-[84px] flex-col justify-center ${sidebarMode === 'mini' ? 'items-center' : ''}`}>
          <div className="flex items-center justify-between gap-3">
            {sidebarMode === 'mini' ? (
              <NavLink
                to="/overview"
                aria-label={data.header.brand}
                className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary text-lg font-black text-text-inverse"
              >
                H
              </NavLink>
            ) : (
              <NavLink to="/overview" className="min-w-0">
                <span className="block text-xl font-black tracking-tight text-primary">
                  {data.header.brand}
                </span>
                <span className="mt-1 block truncate text-xs text-text-muted">
                  {data.header.workspace}
                </span>
              </NavLink>
            )}

            {sidebarMode === 'hidden' && !hideSidebar && (
              <button
                type="button"
                aria-label="Close navigation"
                onClick={() => dispatch(closeSidebar())}
                className="rounded-xl border border-border p-2 text-text-secondary hover:bg-bg-hover"
              >
                <X size={18} />
              </button>
            )}
          </div>
          <div className="mt-4 h-px w-full bg-border" />
        </div>

        <p
          className={`mb-3 mt-4 px-3 text-[10px] font-bold uppercase tracking-[0.18em] text-text-muted ${
            sidebarMode === 'mini' ? 'sr-only' : ''
          }`}
        >
          {data.header.workspace}
        </p>

        <nav aria-label={data.header.workspace} className="flex w-full flex-col gap-1">
          {data.navLinks.map((navLink) => {
            const Icon = linkIcons[navLink.path];

            return (
              <NavLink
                key={navLink.path}
                to={`/${navLink.path}`}
                title={sidebarMode === 'mini' ? navLink.label : undefined}
                onClick={() => {
                  if (sidebarMode === 'hidden') dispatch(closeSidebar());
                }}
                className={({ isActive }) =>
                  `relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition-colors ${
                    sidebarMode === 'mini' ? 'justify-center' : ''
                  } ${
                    isActive
                      ? 'bg-primary text-white'
                      : 'text-text-secondary hover:bg-primary-light hover:text-primary'
                  }`
                }
              >
                <Icon size={19} strokeWidth={2} />
                <span
                  className={
                    sidebarMode === 'mini'
                      ? `absolute top-1/2 z-50 -translate-y-1/2 whitespace-nowrap rounded-lg border border-border bg-bg-surface px-3 py-2 text-xs text-text-primary shadow-sm ${
                          isRtl ? 'right-20' : 'left-20'
                        } ${
                          showLabels
                            ? 'opacity-100'
                            : 'pointer-events-none opacity-0'
                        }`
                      : ''
                  }
                >
                  {navLink.label}
                </span>
              </NavLink>
            );
          })}
        </nav>
      </div>

      {sidebarMode === 'mini' && (
        <button
          type="button"
          aria-label={showLabels ? 'Hide navigation labels' : 'Show navigation labels'}
          onClick={() => dispatch(toggleLabels())}
          className="flex items-center justify-center rounded-xl border border-border p-2 text-text-secondary hover:bg-bg-hover"
        >
          {showLabels ? <ChevronLeft size={18} /> : <ChevronRight size={18} />}
        </button>
      )}
    </aside>
  );
}

export default Sidebar;
