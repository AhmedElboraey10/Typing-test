export function ResultsComparison() {
    return (
        <section
            className="mb-4 flex flex-wrap items-center gap-2.5 rounded-[14px] border border-line bg-panel p-4"
            aria-label="Comparison with previous best"
        >
            <span
                className="rounded-full bg-ok px-3 py-0.75 text-[13px] font-semibold text-bg"
                id="r-badge"
            >
                New best
            </span>

            <span
                id="r-compare"
            >
                +5 WPM compared to your previous best (57)
            </span>
        </section>
    )
}
