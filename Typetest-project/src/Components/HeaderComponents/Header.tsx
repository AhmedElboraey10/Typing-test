import { NavLink } from "react-router"
import type { ChangeThemeProps } from "../../App"

type HeaderProps = ChangeThemeProps & {
    settingsOpen?: boolean
    onToggleSettings?: () => void
}

const linkClass = "keycap"

export function Header( { changeTheme, settingsOpen, onToggleSettings } : HeaderProps ) {
    return (
        <header className="app-header">
            <div className="header-left">
                <div className="brand">
                    <i aria-hidden="true" className="brand-mark">
                        ⌨
                    </i>
                    <span className="brand-name">typetest</span>
                    <span className="rail-label brand-tag hidden sm:inline">/ practice</span>
                </div>

                {onToggleSettings && (
                    <button
                        className="setup-toggle"
                        type="button"
                        aria-expanded={settingsOpen}
                        aria-controls="config"
                        aria-label={settingsOpen ? "Hide test setup" : "Show test setup"}
                        title={settingsOpen ? "Hide test setup" : "Show test setup"}
                        onClick={onToggleSettings}
                    >
                        <span className="setup-gear" aria-hidden="true">⚙</span>
                        <span>Setup</span>
                        <span className="setup-caret" aria-hidden="true">▾</span>
                    </button>
                )}
            </div>

            <div className="header-controls">
                <nav aria-label="Views" className="flex gap-1.5 rounded-xl border border-line bg-panel-2/60 p-1">
                    <NavLink to='/' className={linkClass}>
                        Test
                    </NavLink>

                    <NavLink to='/results' className={linkClass}>
                        Results
                    </NavLink>

                    <NavLink to='/history' className={linkClass}>
                        History
                    </NavLink>
                </nav>

                <button
                    className="keycap h-[38px] w-10 p-0 text-[16px]"
                    id="theme-toggle"
                    type="button"
                    aria-label="Switch to dark mode"
                    title="Toggle theme"
                    onClick={changeTheme}
                >
                    ◐
                </button>
            </div>
        </header>
    )
}
