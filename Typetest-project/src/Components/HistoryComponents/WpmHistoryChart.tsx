export function WpmHistoryChart() {
    return (
        <section
            className="mb-4 rounded-[14px] border border-line bg-panel p-4"
            aria-labelledby="history-chart-title"
        >
            <h2
                className="mb-2.5 text-[15px] font-bold"
                id="history-chart-title"
            >
                WPM across last attempts
            </h2>

            <div
                className="my-1 flex h-30 items-end gap-1.5"
                id="h-chart"
                role="img"
                aria-label="Bar chart of WPM for last attempts"
            >
                <i
                    className="min-w-2 flex-1 rounded-t-sm bg-key opacity-35 h-[48%]"
                ></i>
                <i
                    className="min-w-2 flex-1 rounded-t-sm bg-key opacity-35 h-[55%]"
                ></i>
                <i
                    className="min-w-2 flex-1 rounded-t-sm bg-key opacity-35 h-[52%]"
                ></i>
                <i
                    className="min-w-2 flex-1 rounded-t-sm bg-key opacity-35 h-[63%]"
                ></i>
                <i
                    className="min-w-2 flex-1 rounded-t-sm bg-key opacity-35 h-[60%]"
                ></i>
                <i
                    className="min-w-2 flex-1 rounded-t-sm bg-key opacity-35 h-[70%]"
                ></i>
                <i
                    className="min-w-2 flex-1 rounded-t-sm bg-key opacity-35 h-[66%]"
                ></i>
                <i
                    className="min-w-2 flex-1 rounded-t-sm bg-key opacity-35 h-[78%]"
                ></i>
                <i
                    className="min-w-2 flex-1 rounded-t-sm bg-key opacity-35 h-[74%]"
                ></i>
                <i
                    className="min-w-2 flex-1 rounded-t-sm bg-key opacity-35 h-[88%] last:opacity-100"
                ></i>
            </div>

            <small
                className="text-mute"
            >
                Oldest → newest
            </small>
        </section>
    )
}
