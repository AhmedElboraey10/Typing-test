import { getLastAttempt } from '../../utils/attempts'

export function ResultsHero() {
    const attempt = getLastAttempt()

    return (
        <section className="result-hero" aria-label="Test result summary">
            <div className="result-metric">
                <small className="rail-label">words per minute</small>
                <b className="result-value" id="r-wpm">
                    {attempt?.wpm ?? 0}
                </b>
            </div>

            <div className="result-metric">
                <small className="rail-label">accuracy</small>
                <b className="result-value is-ink" id="r-acc">
                    {attempt?.accuracy ?? 0}%
                </b>
            </div>
        </section>
    )
}
