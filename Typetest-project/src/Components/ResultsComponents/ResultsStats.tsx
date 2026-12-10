import { formatConfig, getLastAttempt } from '../../utils/attempts'

export function ResultsStats() {
    const attempt = getLastAttempt()

    return (
        <section className="result-stats" aria-label="Detailed test statistics">
            <div className="result-cell">
                <small className="rail-label">Raw WPM</small>
                <b id="r-raw">{attempt?.rawWpm ?? 0}</b>
            </div>
            <div className="result-cell">
                <small className="rail-label">Correct chars</small>
                <b className="is-ok" id="r-correct">{attempt?.correct ?? 0}</b>
            </div>
            <div className="result-cell">
                <small className="rail-label">Incorrect chars</small>
                <b className="is-bad" id="r-incorrect">{attempt?.incorrect ?? 0}</b>
            </div>
            <div className="result-cell">
                <small className="rail-label">Total chars</small>
                <b id="r-total">{attempt?.total ?? 0}</b>
            </div>
            <div className="result-cell">
                <small className="rail-label">Test</small>
                <b className="is-text" id="r-config">
                    {attempt ? formatConfig(attempt.config) : 'No test yet'}
                </b>
            </div>
        </section>
    )
}
