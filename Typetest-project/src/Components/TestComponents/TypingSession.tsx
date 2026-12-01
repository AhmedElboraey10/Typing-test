import './TypingSession.css'
import type { userConfiguration } from '../../Pages/Test'
import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router'
import { saveAttempt } from '../../utils/attempts'
import {
    applyKey,
    createAttempt,
    createSession,
    getCurrentItem,
    getStats,
    getTypingTest,
    getVisibleItems,
    type TypingSessionState
} from '../../utils/typing'
import { TypingStats } from './TypingStats'

const wordClass = 'mr-[.6ch] inline-block whitespace-nowrap'
const quoteClass = 'mr-[.6ch] block'
const caretClass = 'typing-caret -ml-0.5 animate-[typing-caret-blink_1s_steps(1)_infinite] border-l-2 border-key motion-reduce:animate-none'

export function TypingSession({ userConfigurationState }: { userConfigurationState: userConfiguration }) {
    const test = getTypingTest(userConfigurationState)
    const limit = Number(userConfigurationState.time)
    const navigate = useNavigate()
    const [session, setSession] = useState(() => createSession(test.chars.length))
    const latestSession = useRef(session)
    const itemRefs = useRef<(HTMLSpanElement | null)[]>([])

    const currentItem = getCurrentItem(test, session.index)
    const visibleItems = getVisibleItems(test, currentItem)

    function update(next: TypingSessionState) {
        latestSession.current = next
        setSession(next)
    }

    function finish(next: TypingSessionState, elapsed: number) {
        if (next.finished) return

        const done = { ...next, finished: true, timer: Math.min(elapsed, limit) }
        update(done)
        saveAttempt(createAttempt(done, test, userConfigurationState, elapsed))
        navigate('/results')
    }

    useEffect(() => {
        if (!session.started || session.finished) return

        const interval = window.setInterval(() => {
            const next = { ...latestSession.current, timer: Math.min(latestSession.current.timer + 1, limit) }
            latestSession.current = next
            setSession(next)
        }, 1000)

        const timeout = window.setTimeout(() => {
            finish({ ...latestSession.current, timer: limit }, limit)
        }, limit * 1000)

        return () => {
            window.clearInterval(interval)
            window.clearTimeout(timeout)
        }
        // Configuration changes remount this session.
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [session.started, session.finished, limit])

    useEffect(() => {
        if (test.isQuote) itemRefs.current[currentItem]?.scrollIntoView({ block: 'nearest' })
    }, [currentItem, test.isQuote])

    function handleKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
        if (event.key === 'Tab') event.preventDefault()

        const next = applyKey(session, event.key, test.chars)
        if (next === session) return

        update(next)

        if (next.index >= test.chars.length) {
            finish(next, Math.max(session.timer, 1))
        }
    }

    const { wpm, accuracy } = getStats(session)
    const result = visibleItems.map((item, itemIndex) => {
        const start = test.starts[itemIndex]

        return (
            <span
                key={itemIndex}
                ref={element => { itemRefs.current[itemIndex] = element }}
                className={test.isQuote ? quoteClass : wordClass}
            >
                {item.split('').map((character, characterIndex) => (
                    <span
                        key={characterIndex}
                        className={`${session.statuses[start + characterIndex]} ${!session.finished && start + characterIndex === session.index ? caretClass : ''}`}
                    >
                        {character === ' ' ? '\u00a0' : character}
                    </span>
                ))}
                {!session.finished && itemIndex < test.items.length - 1 && session.index === start + item.length && (
                    <span className={caretClass} aria-hidden="true" />
                )}
            </span>
        )
    })

    return (
        <div className="rounded-[14px] border border-line bg-panel p-4">
            <TypingStats time={Math.min(session.timer, limit)} wpm={wpm} accuracy={accuracy} />

            <div className="mb-3.5 h-1 overflow-hidden rounded bg-line" role="progressbar" aria-label="Time elapsed" aria-valuemin={0} aria-valuemax={limit} aria-valuenow={Math.min(session.timer, limit)}>
                <i className="block h-full bg-key transition-[width]" style={{ width: `${Math.min(session.timer / limit * 100, 100)}%` }} id="progress" />
            </div>

            <div
                onKeyDown={handleKeyDown}
                className={`relative max-h-[5.7em] cursor-text select-none break-normal font-typing text-2xl leading-[1.9] text-wrap focus:rounded-md focus:outline-2 focus:outline-offset-4 focus:outline-key max-[560px]:text-[19px] ${test.isQuote ? 'custom-scrollbar overflow-x-hidden overflow-y-auto scroll-smooth' : 'overflow-hidden'}`}
                id="text-display"
                tabIndex={0}
                aria-label="Typing area. Click and start typing."
            >
                {result}
            </div>

            <div className="mt-4.5 flex items-center justify-center gap-2.5 text-[13px] text-mute">
                <span>{test.isQuote ? 'Press Enter after each quote' : 'Timer starts on your first key'}</span>
                <button className="cursor-pointer rounded-lg border border-line bg-panel px-3.5 py-1.75 text-inherit focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-key" type="button" onClick={() => update(createSession(test.chars.length))}>
                    <kbd className="rounded-[5px] border border-line border-b-2 bg-bg px-1.5 py-px font-typing text-xs">Tab</kbd> Restart
                </button>
            </div>
        </div>
    )
}
