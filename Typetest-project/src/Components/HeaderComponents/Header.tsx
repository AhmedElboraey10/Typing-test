import { NavLink } from "react-router"
import type { ChangeThemeProps } from "../../App"

type HeaderProps = ChangeThemeProps & {
    settingsOpen?: boolean
    onToggleSettings?: () => void
}

const linkClass = "keycap"

export function Header( { changeTheme, settingsOpen, onToggleSettings } : HeaderProps ) {
    const brand = (
        <>
            <i aria-hidden="true" className="brand-mark">
                ⌨
            </i>
            <span className="brand-name">typetest</span>
            <span className="rail-label hidden translate-y-px sm:inline">/ practice</span>
        </>
    )

    return (
        <header className="app-header">
            {onToggleSettings ? (
                <button
                    className="brand"
                    type="button"
                    aria-expanded={settingsOpen}
                    aria-controls="config"
                    aria-label="Show or hide test setup"
                    title="Show or hide test setup"
                    onClick={onToggleSettings}
                >
                    {brand}
                    <span className="brand-caret" aria-hidden="true">▾</span>
                </button>
            ) : (
                <div className="brand">
                    {brand}
                </div>
            )}

            <div className="flex items-center gap-2">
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
