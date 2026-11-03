export function TypingReview() {
    return (
        <section
            className="rounded-[14px] border border-line bg-panel p-4"
            aria-labelledby="review-title"
        >
            <h2
                className="mb-2.5 text-[15px] font-bold"
                id="review-title"
            >
                Review
            </h2>

            <div
                className="mb-1.5 flex gap-4 text-[13px] text-mute"
                aria-label="Typing review legend"
            >
                <span
                    className="text-ink"
                >
                    ■ correct
                </span>
                <span
                    className="text-bad"
                >
                    ■ incorrect
                </span>
                <span>
                    ■ not typed
                </span>
            </div>

            <div
                className="font-typing text-[17px] leading-[1.9]"
                id="r-review"
            >
                <span
                    className="mr-[.6ch] inline-block text-ink"
                >
                    the
                </span>

                <span
                    className="mr-[.6ch] inline-block"
                >
                    <span
                        className="text-ink"
                    >
                        qu
                    </span>
                    <span
                        className="rounded-sm bg-bad-bg text-bad"
                    >
                        o
                    </span>
                    <span
                        className="text-ink"
                    >
                        ck
                    </span>
                </span>

                <span
                    className="mr-[.6ch] inline-block [text-decoration:underline_wavy_var(--bad)] underline-offset-[6px]"
                >
                    <span
                        className="text-ink"
                    >
                        b
                    </span>
                    <span
                        className="rounded-sm bg-bad-bg text-bad"
                    >
                        e
                    </span>
                    <span
                        className="text-ink"
                    >
                        ow
                    </span>
                    <span
                        className="text-bad opacity-80"
                    >
                        n
                    </span>
                </span>

                <span
                    className="mr-[.6ch] inline-block text-ink"
                >
                    fox
                </span>

                <span
                    className="mr-[.6ch] inline-block text-mute"
                >
                    jumps
                </span>

                <span
                    className="mr-[.6ch] inline-block text-mute"
                >
                    over
                </span>
            </div>
        </section>
    )
}
