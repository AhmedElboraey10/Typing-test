import { getLastAttempt } from '../../utils/attempts'

export function TypingReview() {
    const attempt = getLastAttempt()

    return (
        <section className="result-panel" aria-labelledby="review-title">
            <div className="result-panel-head">
                <h2 className="rail-label" id="review-title">Review</h2>
            </div>

            <div className="review-legend" aria-label="Typing review legend">
                <span className="text-ink">■ correct</span>
                <span className="text-bad">■ incorrect</span>
                <span>■ not typed</span>
            </div>

            <div className="review-text custom-scrollbar" id="r-review" tabIndex={0}>
                {attempt ? attempt.text.split('').map((character, index) => (
                    <span key={index} className={attempt.statuses[index] || 'text-mute'}>
                        {character === ' ' ? '\u00a0' : character}
                    </span>
                )) : <span className="text-mute">Finish a test to see the review.</span>}
            </div>
        </section>
    )
}
