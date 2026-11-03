import "./TypingSession.css"

const correctCharacter = "text-[var(--ink)]"
const untouchedCharacter = "text-[var(--mute)]"
const incorrectCharacter = "rounded-sm bg-[var(--bad-bg)] text-[var(--bad)]"
const word = "mr-[.6ch] inline-block"

export function TypingSession() {
    return (
        <div className="rounded-[14px] border border-[var(--line)] bg-[var(--panel)] p-4">
            <div className="mb-2.5 flex items-baseline gap-7 tabular-nums" id="live-stats" aria-live="off">
                <div className="flex flex-col">
                    <b className="text-[34px] leading-[1.1] font-bold text-[var(--key)] max-[560px]:text-[26px]" id="live-time">30</b>
                    <small className="text-xs text-[var(--mute)]">seconds</small>
                </div>
                <div className="flex flex-col">
                    <b className="text-[34px] leading-[1.1] font-bold max-[560px]:text-[26px]" id="live-wpm">0</b>
                    <small className="text-xs text-[var(--mute)]">wpm</small>
                </div>
                <div className="flex flex-col">
                    <b className="text-[34px] leading-[1.1] font-bold max-[560px]:text-[26px]" id="live-acc">100%</b>
                    <small className="text-xs text-[var(--mute)]">accuracy</small>
                </div>
            </div>
            <div className="mb-[14px] h-1 overflow-hidden rounded bg-[var(--line)]" role="progressbar" aria-label="Time elapsed">
                <i className="block h-full w-[40%] bg-[var(--key)]" id="progress"></i>
            </div>

            <div className="relative max-h-[5.7em] cursor-text select-none overflow-hidden break-normal font-typing text-[24px] leading-[1.9] max-[560px]:text-[19px]" id="text-display" tabIndex={0} aria-label="Typing area. Click and start typing.">
                <span className={word}><span className={correctCharacter}>t</span><span className={correctCharacter}>h</span><span className={correctCharacter}>e</span></span>
                <span className={word}><span className={correctCharacter}>q</span><span className={correctCharacter}>u</span><span className={incorrectCharacter}>o</span><span className={correctCharacter}>c</span><span className={correctCharacter}>k</span></span>
                <span className={`${word} [text-decoration:underline_wavy_var(--bad)] [text-underline-offset:6px]`}><span className={correctCharacter}>b</span><span className={incorrectCharacter}>e</span><span className={correctCharacter}>o</span><span className={correctCharacter}>w</span><span className="text-[var(--bad)] opacity-80">n</span></span>
                <span className={word}><span className="typing-caret ml-[-2px] animate-[typing-caret-blink_1s_steps(1)_infinite] border-l-2 border-[var(--key)] motion-reduce:animate-none">f</span><span className={untouchedCharacter}>o</span><span className={untouchedCharacter}>x</span></span>
                <span className={`${word} ${untouchedCharacter}`}>jumps</span>
                <span className={`${word} ${untouchedCharacter}`}>over</span>
                <span className={`${word} ${untouchedCharacter}`}>42</span>
                <span className={`${word} ${untouchedCharacter}`}>lazy</span>
                <span className={`${word} ${untouchedCharacter}`}>dogs</span>
                <span className={`${word} ${untouchedCharacter}`}>and</span>
                <span className={`${word} ${untouchedCharacter}`}>keep</span>
                <span className={`${word} ${untouchedCharacter}`}>typing</span>
                <span className={`${word} ${untouchedCharacter}`}>fast</span>
                <span className={`${word} ${untouchedCharacter}`}>with</span>
                <span className={`${word} ${untouchedCharacter}`}>focus</span>
            </div>
            <input className="pointer-events-none absolute h-px w-px opacity-0" id="typing-input" type="text" autoComplete="off" autoCapitalize="off" spellCheck="false"
                aria-hidden="true" tabIndex={-1} />

            <div className="mt-[18px] flex items-center justify-center gap-2.5 text-[13px] text-[var(--mute)]">
                <span>Timer starts on your first key</span>
                <button className="cursor-pointer rounded-lg border border-[var(--line)] bg-[var(--panel)] px-3.5 py-[7px] text-inherit focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--key)]" id="restart-btn">
                    <kbd className="rounded-[5px] border border-[var(--line)] border-b-2 bg-[var(--bg)] px-1.5 py-px font-typing text-xs">Tab</kbd> Restart
                </button>
            </div>
        </div>
    )
}
