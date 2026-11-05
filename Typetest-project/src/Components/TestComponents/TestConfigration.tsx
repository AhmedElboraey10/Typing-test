export function TestConfigration( ) {
    return (
        <div
            className="mb-4 flex flex-wrap gap-x-5.5 gap-y-2.5 rounded-[14px] border border-line bg-panel p-4"
            id="config"
        >
            <div
                className="flex flex-wrap items-center gap-1.5"
                data-key="duration"
            >
                <span
                    className="mr-0.5 text-[13px] text-mute"
                >
                    Time
                </span>

                <button
                    className="cursor-pointer rounded-lg border border-line bg-panel px-2.75 py-1 text-sm/normal text-inherit focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-key aria-pressed:border-key aria-pressed:bg-key aria-pressed:text-key-ink aria-pressed:shadow-[0_2px_0_rgba(0,0,0,0.25)]"
                    data-v="15"
                    aria-pressed="false"
                >
                    15
                </button>

                <button
                    className="cursor-pointer rounded-lg border border-line bg-panel px-2.75 py-1 text-sm/normal text-inherit focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-key aria-pressed:border-key aria-pressed:bg-key aria-pressed:text-key-ink aria-pressed:shadow-[0_2px_0_rgba(0,0,0,0.25)]"
                    data-v="30"
                    aria-pressed="true"
                >
                    30
                </button>

                <button
                    className="cursor-pointer rounded-lg border border-line bg-panel px-2.75 py-1 text-sm/normal text-inherit focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-key aria-pressed:border-key aria-pressed:bg-key aria-pressed:text-key-ink aria-pressed:shadow-[0_2px_0_rgba(0,0,0,0.25)]"
                    data-v="60"
                    aria-pressed="false"
                >
                    60
                </button>

                <button
                    className="cursor-pointer rounded-lg border border-line bg-panel px-2.75 py-1 text-sm/normal text-inherit focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-key aria-pressed:border-key aria-pressed:bg-key aria-pressed:text-key-ink aria-pressed:shadow-[0_2px_0_rgba(0,0,0,0.25)]"
                    data-v="120"
                    aria-pressed="false"
                >
                    120
                </button>
            </div>

            <div
                className="flex flex-wrap items-center gap-1.5"
                data-key="level"
            >
                <span
                    className="mr-0.5 text-[13px] text-mute"
                >
                    Level
                </span>

                <button
                    className="cursor-pointer rounded-lg border border-line bg-panel px-2.75 py-1 text-sm/normal text-inherit focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-key aria-pressed:border-key aria-pressed:bg-key aria-pressed:text-key-ink aria-pressed:shadow-[0_2px_0_rgba(0,0,0,0.25)]"
                    data-v="easy"
                    aria-pressed="false"
                >
                    Easy
                </button>

                <button
                    className="cursor-pointer rounded-lg border border-line bg-panel px-2.75 py-1 text-sm/normal text-inherit focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-key aria-pressed:border-key aria-pressed:bg-key aria-pressed:text-key-ink aria-pressed:shadow-[0_2px_0_rgba(0,0,0,0.25)]"
                    data-v="medium"
                    aria-pressed="true"
                >
                    Medium
                </button>

                <button
                    className="cursor-pointer rounded-lg border border-line bg-panel px-2.75 py-1 text-sm/normal text-inherit focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-key aria-pressed:border-key aria-pressed:bg-key aria-pressed:text-key-ink aria-pressed:shadow-[0_2px_0_rgba(0,0,0,0.25)]"
                    data-v="hard"
                    aria-pressed="false"
                >
                    Hard
                </button>
            </div>

            <div
                className="flex flex-wrap items-center gap-1.5"
                data-key="mode"
            >
                <span
                    className="mr-0.5 text-[13px] text-mute"
                >
                    Text
                </span>

                <button
                    className="cursor-pointer rounded-lg border border-line bg-panel px-2.75 py-1 text-sm/normal text-inherit focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-key aria-pressed:border-key aria-pressed:bg-key aria-pressed:text-key-ink aria-pressed:shadow-[0_2px_0_rgba(0,0,0,0.25)]"
                    data-v="words"
                    aria-pressed="true"
                >
                    Words
                </button>

                <button
                    className="cursor-pointer rounded-lg border border-line bg-panel px-2.75 py-1 text-sm/normal text-inherit focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-key aria-pressed:border-key aria-pressed:bg-key aria-pressed:text-key-ink aria-pressed:shadow-[0_2px_0_rgba(0,0,0,0.25)]"
                    data-v="quotes"
                    aria-pressed="false"
                >
                    Quotes
                </button>
            </div>

            <div
                className="flex flex-wrap items-center gap-1.5"
            >
                <span
                    className="mr-0.5 text-[13px] text-mute"
                >
                    Extras
                </span>

                <button
                    className="cursor-pointer rounded-lg border border-line bg-panel px-2.75 py-1 text-sm/normal text-inherit focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-key aria-pressed:border-key aria-pressed:bg-key aria-pressed:text-key-ink aria-pressed:shadow-[0_2px_0_rgba(0,0,0,0.25)]"
                    data-toggle="punctuation"
                    aria-pressed="false"
                >
                    @ Punctuation
                </button>

                <button
                    className="cursor-pointer rounded-lg border border-line bg-panel px-2.75 py-1 text-sm/normal text-inherit focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-key aria-pressed:border-key aria-pressed:bg-key aria-pressed:text-key-ink aria-pressed:shadow-[0_2px_0_rgba(0,0,0,0.25)]"
                    data-toggle="numbers"
                    aria-pressed="true"
                >
                    # Numbers
                </button>
            </div>
        </div>
    )
}
