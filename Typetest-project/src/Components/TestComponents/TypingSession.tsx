import "./TypingSession.css"
import content  from '../../content.json'
import type { userConfiguration } from '../../Pages/Test'

const correctCharacter = "text-ink"
const untouchedCharacter = "text-mute"
const incorrectCharacter = "rounded-sm bg-bad-bg text-bad"
const word = "mr-[.6ch] inline-block"

export function TypingSession( { userConfigurationState } : { userConfigurationState : userConfiguration} ) {

    type contentExtras = 'plain' | 'punctuation' | 'numbers' | 'punctuationAndNumbers';
    const extrasResult : () => contentExtras = () => {
        switch (true) {
            case ((userConfigurationState.punctuation === true) && (userConfigurationState.number === false)):
                return 'punctuation'
            case ((userConfigurationState.punctuation === false) && (userConfigurationState.number === true)):
                return 'numbers'
            case ((userConfigurationState.punctuation === true) && (userConfigurationState.number === true)):
                return 'punctuationAndNumbers'
        }
        return 'plain'
    }

    const data = content[userConfigurationState.text][userConfigurationState.level][extrasResult()]

    // const rawData = data.map( ele => {
    //         return (
    //             ele.split('').map( ele => {
    //                 return (
    //                     ele
    //                 )
    //             }

    //             )
    //         )
    //     }
    // )

    const result = data.map( ele => {
        return (
            <span
                className={word}
                key={crypto.randomUUID()}
            >
                {
                    ele.split('').map(ele => {
                        return (
                            <span
                                className={untouchedCharacter}
                                key={crypto.randomUUID()}
                            >
                                {ele}
                            </span>
                        )
                    })
                }
            </span>
        )
    })

    console.log(result)

    function startTimer(e: React.KeyboardEvent<HTMLDivElement>): void {
        if (e.key === data[0][0]) {
            console.log('timer started now')
        }
    }

    return (
        <div
            className="rounded-[14px] border border-line bg-panel p-4"
        >
            <div
                className="mb-2.5 flex items-baseline gap-7 tabular-nums"
                id="live-stats"
                aria-live="off"
            >
                <div
                    className="flex flex-col"
                >
                    <b
                        className="text-[34px] leading-[1.1] font-bold text-key max-[560px]:text-[26px]"
                        id="live-time"
                    >
                        0
                    </b>
                    <small
                        className="text-xs text-mute"
                    >
                        seconds
                    </small>
                </div>

                <div
                    className="flex flex-col"
                >
                    <b
                        className="text-[34px] leading-[1.1] font-bold max-[560px]:text-[26px]"
                        id="live-wpm"
                    >
                        0
                    </b>
                    <small
                        className="text-xs text-mute"
                    >
                        wpm
                    </small>
                </div>

                <div
                    className="flex flex-col"
                >
                    <b
                        className="text-[34px] leading-[1.1] font-bold max-[560px]:text-[26px]"
                        id="live-acc"
                    >
                        0%
                    </b>
                    <small
                        className="text-xs text-mute"
                    >
                        accuracy
                    </small>
                </div>
            </div>

            <div
                className="mb-3.5 h-1 overflow-hidden rounded bg-line"
                role="progressbar"
                aria-label="Time elapsed"
            >
                <i
                    className="block h-full w-[40%] bg-key"
                    id="progress"
                ></i>
            </div>

            <div
                onKeyDown={startTimer}
                className="relative max-h-[5.7em] cursor-text select-none overflow-hidden break-normal font-typing text-2xl leading-[1.9] max-[560px]:text-[19px]"
                id="text-display"
                tabIndex={ 0 }
                aria-label="Typing area. Click and start typing."
            >
                {result}
                {/* <span
                    className={ word }
                >
                    <span
                        className={ correctCharacter }
                    >
                        t
                    </span>
                    <span
                        className={ correctCharacter }
                    >
                        h
                    </span>
                    <span
                        className={ correctCharacter }
                    >
                        e
                    </span>
                </span>

                <span
                    className={ word }
                >
                    <span
                        className={ correctCharacter }
                    >
                        q
                    </span>
                    <span
                        className={ correctCharacter }
                    >
                        u
                    </span>
                    <span
                        className={ incorrectCharacter }
                    >
                        o
                    </span>
                    <span
                        className={ correctCharacter }
                    >
                        c
                    </span>
                    <span
                        className={ correctCharacter }
                    >
                        k
                    </span>
                </span>

                <span
                    className={ `${ word } [text-decoration:underline_wavy_var(--bad)] underline-offset-[6px]` }
                >
                    <span
                        className={ correctCharacter }
                    >
                        b
                    </span>
                    <span
                        className={ incorrectCharacter }
                    >
                        e
                    </span>
                    <span
                        className={ correctCharacter }
                    >
                        o
                    </span>
                    <span
                        className={ correctCharacter }
                    >
                        w
                    </span>
                    <span
                        className="text-bad opacity-80"
                    >
                        n
                    </span>
                </span>

                <span
                    className={ word }
                >
                    <span
                        className="typing-caret -ml-0.5 animate-[typing-caret-blink_1s_steps(1)_infinite] border-l-2 border-key motion-reduce:animate-none"
                    >
                        f
                    </span>
                    <span
                        className={ untouchedCharacter }
                    >
                        o
                    </span>
                    <span
                        className={ untouchedCharacter }
                    >
                        x
                    </span>
                </span>

                <span
                    className={ `${ word } ${ untouchedCharacter }` }
                >
                    jumps
                </span>
                <span
                    className={ `${ word } ${ untouchedCharacter }` }
                >
                    over
                </span>
                <span
                    className={ `${ word } ${ untouchedCharacter }` }
                >
                    42
                </span>
                <span
                    className={ `${ word } ${ untouchedCharacter }` }
                >
                    lazy
                </span>
                <span
                    className={ `${ word } ${ untouchedCharacter }` }
                >
                    dogs
                </span>
                <span
                    className={ `${ word } ${ untouchedCharacter }` }
                >
                    and
                </span>
                <span
                    className={ `${ word } ${ untouchedCharacter }` }
                >
                    keep
                </span>
                <span
                    className={ `${ word } ${ untouchedCharacter }` }
                >
                    typing
                </span>
                <span
                    className={ `${ word } ${ untouchedCharacter }` }
                >
                    fast
                </span>
                <span
                    className={ `${ word } ${ untouchedCharacter }` }
                >
                    with
                </span>
                <span
                    className={ `${ word } ${ untouchedCharacter }` }
                >
                    focus
                </span> */}
            </div>

            <input
                className="pointer-events-none absolute h-px w-px opacity-0"
                id="typing-input"
                type="text"
                autoComplete="off"
                autoCapitalize="off"
                spellCheck="false"
                aria-hidden="true"
                tabIndex={ -1 }
            />

            <div
                className="mt-4.5 flex items-center justify-center gap-2.5 text-[13px] text-mute"
            >
                <span>
                    Timer starts on your first key
                </span>

                <button
                    className="cursor-pointer rounded-lg border border-line bg-panel px-3.5 py-1.75 text-inherit focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-key"
                    id="restart-btn"
                >
                    <kbd
                        className="rounded-[5px] border border-line border-b-2 bg-bg px-1.5 py-px font-typing text-xs"
                    >
                        Tab
                    </kbd>
                    { " " }Restart
                </button>
            </div>
        </div>
    )
}
