export function HistoryStats() {
    return (
        <section
            className="mb-4 grid grid-cols-[repeat(auto-fit,minmax(130px,1fr))] gap-3"
            aria-label="Typing history summary"
        >
            <div
                className="rounded-[14px] border border-line bg-panel px-3.5 py-3"
            >
                <small
                    className="text-mute"
                >
                    Best WPM
                </small>
                <b
                    className="block text-2xl tabular-nums"
                    id="h-best"
                >
                    71
                </b>
            </div>

            <div
                className="rounded-[14px] border border-line bg-panel px-3.5 py-3"
            >
                <small
                    className="text-mute"
                >
                    Average WPM
                </small>
                <b
                    className="block text-2xl tabular-nums"
                    id="h-avg"
                >
                    58
                </b>
            </div>

            <div
                className="rounded-[14px] border border-line bg-panel px-3.5 py-3"
            >
                <small
                    className="text-mute"
                >
                    Avg accuracy
                </small>
                <b
                    className="block text-2xl tabular-nums"
                    id="h-acc"
                >
                    95%
                </b>
            </div>

            <div
                className="rounded-[14px] border border-line bg-panel px-3.5 py-3"
            >
                <small
                    className="text-mute"
                >
                    Tests taken
                </small>
                <b
                    className="block text-2xl tabular-nums"
                    id="h-count"
                >
                    24
                </b>
            </div>
        </section>
    )
}
