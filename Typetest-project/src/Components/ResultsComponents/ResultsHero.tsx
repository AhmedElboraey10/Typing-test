import { getLastAttempt } from '../../utils/attempts'

export function ResultsHero() {
    const attempt = getLastAttempt()

    return (
        <section
            className="mb-4 grid grid-cols-2 gap-4"
            aria-label="Test result summary"
        >
            <div
                className="rounded-[14px] border border-line bg-panel p-4"
            >
                <small
                    className="text-mute"
                >
                    WPM
                </small>
                <b
                    className="block text-[56px] leading-[1.05] font-bold text-key tabular-nums max-[560px]:text-[42px]"
                    id="r-wpm"
                >
                    {attempt?.wpm ?? 0}
                </b>
            </div>

            <div
                className="rounded-[14px] border border-line bg-panel p-4"
            >
                <small
                    className="text-mute"
                >
                    Accuracy
                </small>
                <b
                    className="block text-[56px] leading-[1.05] font-bold text-key tabular-nums max-[560px]:text-[42px]"
                    id="r-acc"
                >
                    {attempt?.accuracy ?? 0}%
                </b>
            </div>
        </section>
    )
}
