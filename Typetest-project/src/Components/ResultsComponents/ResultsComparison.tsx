import { getAttempts } from '../../utils/attempts'

export function ResultsComparison() {
    const attempts = getAttempts()
    const current = attempts[0]
    const previous = attempts[1]
    const difference = current && previous ? Math.round(current.wpm - previous.wpm) : 0
    const isBest = Boolean(current && (!previous || current.wpm >= Math.max(...attempts.slice(1).map(attempt => attempt.wpm), 0)))

    return (
        <section className="mb-4 flex flex-wrap items-center gap-2.5 rounded-[14px] border border-line bg-panel p-4" aria-label="Comparison with previous best">
            <span className={`rounded-full px-3 py-0.75 text-[13px] font-semibold ${isBest ? 'bg-ok text-bg' : 'bg-line'}`} id="r-badge">
                {isBest ? 'New best' : 'Result'}
            </span>
            <span id="r-compare">
                {previous ? `${difference >= 0 ? '+' : ''}${difference} WPM compared to the previous attempt (${previous.wpm})` : 'Complete another test to compare your result'}
            </span>
        </section>
    )
}
