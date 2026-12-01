import { getLastAttempt } from '../../utils/attempts'

export function TypingReview() {
    const attempt = getLastAttempt()

    return (
        <section className="rounded-[14px] border border-line bg-panel p-4" aria-labelledby="review-title">
            <h2 className="mb-2.5 text-[15px] font-bold" id="review-title">Review</h2>
            <div className="mb-1.5 flex gap-4 text-[13px] text-mute" aria-label="Typing review legend">
                <span className="text-ink">■ correct</span>
                <span className="text-bad">■ incorrect</span>
                <span>■ not typed</span>
            </div>
            <div className="custom-scrollbar max-h-40 overflow-x-auto overflow-y-hidden whitespace-nowrap font-typing text-[17px] leading-[1.9]" id="r-review" tabIndex={0}>
                {attempt ? attempt.text.split('').map((character, index) => (
                    <span key={index} className={attempt.statuses[index] || 'text-mute'}>
                        {character === ' ' ? '\u00a0' : character}
                    </span>
                )) : <span className="text-mute">Finish a test to see the review.</span>}
            </div>
        </section>
    )
}
