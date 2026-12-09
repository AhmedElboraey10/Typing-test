import { NavLink } from "react-router"
import type { ChangeThemeProps } from "../../App"

const linkClass = "keycap"

export function Header( { changeTheme } : ChangeThemeProps ) {
    return (
        <header className="app-header">
            <div className="flex items-center gap-2.5">
                <i aria-hidden="true" className="grid h-7 w-7 place-items-center rounded-md bg-key text-[15px] not-italic leading-none text-key-ink shadow-[0_2px_0_color-mix(in_srgb,var(--key)_55%,#000)]">
                    ⌨
                </i>
                <span className="font-ui text-[19px] font-bold tracking-[-0.03em]">
                    typetest
                </span>
                <span className="rail-label hidden translate-y-px sm:inline">/ practice</span>
            </div>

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
