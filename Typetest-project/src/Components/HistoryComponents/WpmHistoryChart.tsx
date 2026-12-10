import type { Attempt } from '../../utils/attempts'

export function WpmHistoryChart({ attempts }: { attempts: Attempt[] }) {
    const values = attempts.slice(0, 10).reverse()
    const max = Math.max(...values.map(attempt => attempt.wpm), 1)

    return (
        <section className="result-panel" aria-labelledby="history-chart-title">
            <div className="result-panel-head">
                <h2 className="rail-label" id="history-chart-title">WPM across last attempts</h2>
                <small className="panel-hint">Oldest → newest</small>
            </div>

            <div className="chart" id="h-chart" role="img" aria-label="Bar chart of WPM for last attempts">
                {values.length ? values.map((attempt, index) => (
                    <i
                        key={attempt.id}
                        className={`chart-bar${index === values.length - 1 ? ' is-latest' : ''}`}
                        style={{ height: `${Math.max(attempt.wpm / max * 100, 8)}%` }}
                        title={`${attempt.wpm} WPM`}
                    />
                )) : <span className="chart-empty">Finish a test to see your history.</span>}
            </div>
        </section>
    )
}
