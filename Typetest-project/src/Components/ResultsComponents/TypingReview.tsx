export function TypingReview() {
    return (
        <section className="rounded-[14px] border border-[var(--line)] bg-[var(--panel)] p-4" aria-labelledby="review-title">
            <h2 className="mb-2.5 text-[15px] font-bold">Review</h2>
            <div className="mb-1.5 flex gap-4 text-[13px] text-[var(--mute)]" aria-label="Typing review legend">
                <span className="text-[var(--ink)]">■ correct</span>
                <span className="text-[var(--bad)]">■ incorrect</span>
                <span>■ not typed</span>
            </div>
            <div className="font-typing text-[17px] leading-[1.9]" id="r-review">
                <span className="mr-[.6ch] inline-block text-[var(--ink)]">the</span>
                <span className="mr-[.6ch] inline-block"><span className="text-[var(--ink)]">qu</span><span className="rounded-sm bg-[var(--bad-bg)] text-[var(--bad)]">o</span><span className="text-[var(--ink)]">ck</span></span>
                <span className="mr-[.6ch] inline-block [text-decoration:underline_wavy_var(--bad)] [text-underline-offset:6px]"><span className="text-[var(--ink)]">b</span><span className="rounded-sm bg-[var(--bad-bg)] text-[var(--bad)]">e</span><span className="text-[var(--ink)]">ow</span><span className="text-[var(--bad)] opacity-80">n</span></span>
                <span className="mr-[.6ch] inline-block text-[var(--ink)]">fox</span>
                <span className="mr-[.6ch] inline-block text-[var(--mute)]">jumps</span>
                <span className="mr-[.6ch] inline-block text-[var(--mute)]">over</span>
            </div>
        </section>
    )
}
