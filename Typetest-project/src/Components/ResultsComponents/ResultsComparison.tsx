import { getAttempts } from '../../utils/attempts'

export function ResultsComparison() {
    const attempts = getAttempts()
    const current = attempts[0]
    const previous = attempts[1]
    const difference = current && previous ? Math.round(current.wpm - previous.wpm) : 0
    const isBest = Boolean(current && (!previous || current.wpm >= Math.max(...attempts.slice(1).map(attempt => attempt.wpm), 0)))

    return (
        <section className="result-note" aria-label="Comparison with previous best">
            {current && (
                <span className={`result-badge${isBest ? ' is-best' : ''}`} id="r-badge">
                    {isBest ? 'New best' : 'Result'}
                </span>
            )}
            <span id="r-compare">
                {!current
                    ? 'Finish a test to see your result and review.'
                    : previous
                        ? `${difference >= 0 ? '+' : ''}${difference} WPM compared to the previous attempt (${previous.wpm})`
                        : 'Complete another test to compare your result'}
            </span>
        </section>
    )
}
