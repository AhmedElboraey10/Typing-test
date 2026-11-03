type HeaderView = "test" | "results" | "history"

export function Header({ currentView = "test" }: { currentView?: HeaderView }) {
    return (
        <header className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div className="text-xl font-bold tracking-[-0.02em]">
                <i aria-hidden="true" className="mr-1.5 rounded-md bg-[var(--key)] px-2 py-px not-italic text-[var(--key-ink)] shadow-[0_3px_0_rgba(0,0,0,0.25)]">⌨</i>typetest
            </div>
            <div className="flex items-center gap-2">
                <nav aria-label="Views" className="flex gap-1.5">
                    <button type="button" data-view="test" aria-current={currentView === "test" ? "page" : undefined} className="cursor-pointer rounded-lg border border-[var(--line)] bg-[var(--panel)] px-3.5 py-[7px] text-inherit focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--key)] aria-[current=page]:border-[var(--ink)] aria-[current=page]:bg-[var(--ink)] aria-[current=page]:text-[var(--bg)]">Test</button>
                    <button type="button" data-view="results" aria-current={currentView === "results" ? "page" : undefined} className="cursor-pointer rounded-lg border border-[var(--line)] bg-[var(--panel)] px-3.5 py-[7px] text-inherit focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--key)] aria-[current=page]:border-[var(--ink)] aria-[current=page]:bg-[var(--ink)] aria-[current=page]:text-[var(--bg)]">Results</button>
                    <button type="button" data-view="history" aria-current={currentView === "history" ? "page" : undefined} className="cursor-pointer rounded-lg border border-[var(--line)] bg-[var(--panel)] px-3.5 py-[7px] text-inherit focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--key)] aria-[current=page]:border-[var(--ink)] aria-[current=page]:bg-[var(--ink)] aria-[current=page]:text-[var(--bg)]">History</button>
                </nav>
                <button className="grid h-[34px] w-9 cursor-pointer place-items-center rounded-lg border border-[var(--line)] bg-[var(--panel)] p-0 text-[17px] leading-none text-inherit focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--key)]" id="theme-toggle" type="button" aria-label="Switch to dark mode"
                    title="Toggle theme">◐</button>
            </div>
        </header>
    )
}
