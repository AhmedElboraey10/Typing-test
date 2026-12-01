import { formatConfig, formatDate, type Attempt } from '../../utils/attempts'

const cell = 'whitespace-nowrap border-b border-line px-2.5 py-[9px] text-left'

export function AttemptsTable({ attempts, onClear }: { attempts: Attempt[]; onClear: () => void }) {
    const rows = attempts.slice(0, 10)
    const best = Math.max(...attempts.map(attempt => attempt.wpm), 0)

    return (
        <section className="rounded-[14px] border border-line bg-panel p-4" aria-labelledby="attempts-title">
            <div className="mb-2 flex items-center justify-between">
                <h2 className="m-0 text-[15px] font-bold" id="attempts-title">Last 10 attempts</h2>
                <button
                    className="cursor-pointer rounded-lg border border-line bg-panel px-3.5 py-1.75 text-inherit focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-key disabled:cursor-not-allowed disabled:opacity-50"
                    id="clear-history"
                    type="button"
                    onClick={onClear}
                    disabled={!attempts.length}
                >
                    Clear history
                </button>
            </div>

            <div className="overflow-x-auto">
                <table className="w-full min-w-140 border-collapse tabular-nums" id="h-table">
                    <thead>
                        <tr>
                            {['Date', 'WPM', 'vs previous', 'Raw', 'Accuracy', 'Test'].map(title => <th key={title} className={`${cell} text-[13px] font-medium text-mute`} scope="col">{title}</th>)}
                        </tr>
                    </thead>
                    <tbody>
                        {rows.map((attempt, index) => {
                            const previous = attempts[index + 1]
                            const difference = previous ? Math.round(attempt.wpm - previous.wpm) : 0
                            const resultCell = attempt.wpm === best ? `${cell} bg-[color-mix(in_srgb,var(--key)_12%,transparent)]` : cell

                            return (
                                <tr key={attempt.id}>
                                    <td className={resultCell}>{formatDate(attempt.date)}</td>
                                    <td className={resultCell}><b>{attempt.wpm}</b>{attempt.wpm === best ? ' *' : ''}</td>
                                    <td className={`${cell} ${difference >= 0 ? 'text-ok' : 'text-bad'}`}>{previous ? `${difference >= 0 ? '+' : ''}${difference}` : '-'}</td>
                                    <td className={cell}>{attempt.rawWpm}</td>
                                    <td className={cell}>{attempt.accuracy}%</td>
                                    <td className={cell}>{formatConfig(attempt.config)}</td>
                                </tr>
                            )
                        })}
                        {!rows.length && <tr><td className="p-7 text-center text-mute" colSpan={6}>No tests yet. Finish a test and it will show here.</td></tr>}
                    </tbody>
                </table>
            </div>
        </section>
    )
}
