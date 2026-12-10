import { formatConfig, formatDate, type Attempt } from '../../utils/attempts'

export function AttemptsTable({ attempts, onClear }: { attempts: Attempt[]; onClear: () => void }) {
    const rows = attempts.slice(0, 10)
    const best = Math.max(...attempts.map(attempt => attempt.wpm), 0)

    return (
        <section className="result-panel" aria-labelledby="attempts-title">
            <div className="result-panel-head">
                <h2 className="rail-label" id="attempts-title">Last 10 attempts</h2>
                <button
                    className="keycap"
                    id="clear-history"
                    type="button"
                    onClick={onClear}
                    disabled={!attempts.length}
                >
                    Clear history
                </button>
            </div>

            <div className="table-scroll custom-scrollbar">
                <table className="result-table" id="h-table">
                    <thead>
                        <tr>
                            {['Date', 'WPM', 'vs previous', 'Raw', 'Accuracy', 'Test'].map(title => (
                                <th key={title} scope="col">{title}</th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {rows.map((attempt, index) => {
                            const previous = attempts[index + 1]
                            const difference = previous ? Math.round(attempt.wpm - previous.wpm) : 0
                            const isBest = attempt.wpm === best

                            return (
                                <tr key={attempt.id} className={isBest ? 'is-best' : undefined}>
                                    <td>{formatDate(attempt.date)}</td>
                                    <td><b>{attempt.wpm}</b>{isBest ? ' *' : ''}</td>
                                    <td className={difference >= 0 ? 'is-ok' : 'is-bad'}>{previous ? `${difference >= 0 ? '+' : ''}${difference}` : '-'}</td>
                                    <td>{attempt.rawWpm}</td>
                                    <td>{attempt.accuracy}%</td>
                                    <td>{formatConfig(attempt.config)}</td>
                                </tr>
                            )
                        })}
                        {!rows.length && (
                            <tr>
                                <td className="table-empty" colSpan={6}>No tests yet. Finish a test and it will show here.</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </section>
    )
}
