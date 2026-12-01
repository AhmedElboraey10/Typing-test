import type { Attempt } from '../../utils/attempts'

export function WpmHistoryChart({ attempts }: { attempts: Attempt[] }) {
    const values = attempts.slice(0, 10).reverse()
    const max = Math.max(...values.map(attempt => attempt.wpm), 1)

    return (
        <section className="mb-4 rounded-[14px] border border-line bg-panel p-4" aria-labelledby="history-chart-title">
            <h2 className="mb-2.5 text-[15px] font-bold" id="history-chart-title">WPM across last attempts</h2>
            <div className="my-1 flex h-30 items-end gap-1.5" id="h-chart" role="img" aria-label="Bar chart of WPM for last attempts">
                {values.length ? values.map((attempt, index) => (
                    <i
                        key={attempt.id}
                        className={`min-w-2 flex-1 rounded-t-sm bg-key ${index === values.length - 1 ? 'opacity-100' : 'opacity-35'}`}
                        style={{ height: `${Math.max(attempt.wpm / max * 100, 8)}%` }}
                        title={`${attempt.wpm} WPM`}
                    />
                )) : <span className="m-auto text-sm text-mute">Finish a test to see your history.</span>}
            </div>
            <small className="text-mute">Oldest → newest</small>
        </section>
    )
}
