import { Bell, Menu, Moon, Sun } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { toggleLanguage } from '../../features/app/lang/langSlice.js';
import { toggleSidebarSm } from '../../features/app/layout/layoutSlice.js';
import { toggleTheme } from '../../features/app/ui/uiSlice.js';

function Navbar({ data }) {
  const dispatch = useDispatch();
  const theme = useSelector((state) => state.ui.theme);
  const { sidebarMode } = useSelector((state) => state.layout);

  return (
    <header className="sticky top-0 z-20 flex h-[72px] items-center justify-between border-b border-border bg-bg-navbar px-4 md:px-7">
      <div className="flex min-w-0 items-center gap-3">
        <button
          type="button"
          aria-label="Toggle navigation"
          aria-expanded={sidebarMode === 'hidden' ? undefined : true}
          onClick={() => dispatch(toggleSidebarSm())}
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border bg-bg-hover text-text-secondary hover:bg-bg-active sm:hidden"
        >
          <Menu size={19} />
        </button>
        <div className="hidden min-w-0 sm:block">
          <p className="truncate text-sm font-semibold text-text-primary">
            {data.header.workspace}
          </p>
          <p className="mt-0.5 text-xs text-text-muted">Al Noor Specialist Hospital</p>
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-2 sm:gap-3">
        <button
          type="button"
          aria-label="Notifications"
          className="relative hidden h-10 w-10 items-center justify-center rounded-xl border border-border bg-bg-card text-text-secondary hover:bg-bg-hover sm:flex"
        >
          <Bell size={18} />
          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-primary" />
        </button>
        <button
          type="button"
          onClick={() => dispatch(toggleLanguage())}
          className="rounded-xl border border-border bg-bg-card px-3 py-2 text-xs font-semibold text-text-primary hover:bg-bg-hover sm:text-sm"
        >
          {data.header.language}
        </button>
        <button
          type="button"
          aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
          onClick={() => dispatch(toggleTheme())}
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-bg-hover text-text-primary hover:bg-bg-active"
        >
          {theme === 'dark' ? (
            <Sun size={18} className="text-warning" />
          ) : (
            <Moon size={18} />
          )}
        </button>

        <div className="ms-1 hidden items-center gap-3 border-s border-border ps-3 sm:flex">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-light text-sm font-bold text-primary">
            {data.header.user.initials}
          </div>
          <div className="hidden min-w-0 xl:block">
            <p className="max-w-36 truncate text-sm font-semibold text-text-primary">
              {data.header.user.name}
            </p>
            <p className="max-w-36 truncate text-xs text-text-muted">
              {data.header.user.role}
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
