export function ResultsStats() {
    return (
        <section
            className="mb-4 grid grid-cols-[repeat(auto-fit,minmax(130px,1fr))] gap-3"
            aria-label="Detailed test statistics"
        >
            <div
                className="rounded-[14px] border border-line bg-panel px-3.5 py-3"
            >
                <small
                    className="text-mute"
                >
                    Raw WPM
                </small>
                <b
                    className="block text-2xl tabular-nums"
                    id="r-raw"
                >
                    66
                </b>
            </div>

            <div
                className="rounded-[14px] border border-line bg-panel px-3.5 py-3"
            >
                <small
                    className="text-mute"
                >
                    Correct chars
                </small>
                <b
                    className="block text-2xl text-ok tabular-nums"
                    id="r-correct"
                >
                    155
                </b>
            </div>

            <div
                className="rounded-[14px] border border-line bg-panel px-3.5 py-3"
            >
                <small
                    className="text-mute"
                >
                    Incorrect chars
                </small>
                <b
                    className="block text-2xl text-bad tabular-nums"
                    id="r-incorrect"
                >
                    10
                </b>
            </div>

            <div
                className="rounded-[14px] border border-line bg-panel px-3.5 py-3"
            >
                <small
                    className="text-mute"
                >
                    Total chars
                </small>
                <b
                    className="block text-2xl tabular-nums"
                    id="r-total"
                >
                    165
                </b>
            </div>

            <div
                className="rounded-[14px] border border-line bg-panel px-3.5 py-3"
            >
                <small
                    className="text-mute"
                >
                    Test
                </small>
                <b
                    className="block text-base tabular-nums"
                    id="r-config"
                >
                    30s · medium · words
                </b>
            </div>
        </section>
    )
}
