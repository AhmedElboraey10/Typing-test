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
const caretClass = 'typing-caret -ml-0.5 animate-[typing-caret-blink_1s_steps(1)_infinite] border-l-2 border-accent motion-reduce:animate-none'

export function TypingSession({ userConfigurationState, settingsOpen, onOpenSetup }: { userConfigurationState: userConfiguration; settingsOpen: boolean; onOpenSetup: () => void }) {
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
        // Keep the browser from scrolling the typing area / page on Tab and Space.
        if (event.key === 'Tab' || event.key === ' ') event.preventDefault()

        const next = applyKey(session, event.key, test.chars)
        if (next === session) return

        update(next)

        if (next.index >= test.chars.length) {
            finish(next, Math.max(session.timer, 1))
        }
    }

    const { wpm, accuracy } = getStats(session)
    const elapsed = Math.min(session.timer, limit)
    const progress = Math.min(session.timer / limit * 100, 100)
    const quoteNumber = Math.max(currentItem, 0) + 1
    const result = visibleItems.map((item, itemIndex) => {
        const start = test.starts[itemIndex]

        return (
            <span
                key={itemIndex}
                ref={element => { itemRefs.current[itemIndex] = element }}
                className={`${test.isQuote ? quoteClass : wordClass}${test.isQuote && itemIndex === currentItem ? ' is-active' : ''}`}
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
        <>
            <section className="typing-stage" aria-label="Typing stage">
                <div className="stage-progress" role="progressbar" aria-label="Time elapsed" aria-valuemin={0} aria-valuemax={limit} aria-valuenow={elapsed}>
                    <i style={{ width: `${progress}%` }} id="progress" />
                </div>

                <div className="stage-inner">
                    <div className="stage-meta">
                        <b>{userConfigurationState.text}</b>
                        <span className="dot" aria-hidden="true">/</span>
                        <span>{userConfigurationState.level}</span>
                        <span className="dot" aria-hidden="true">/</span>
                        <span>{limit}s</span>

                        <button
                            className="meta-settings"
                            type="button"
                            aria-label="Open test setup"
                            aria-expanded={settingsOpen}
                            aria-controls="config"
                            title="Test setup"
                            onClick={onOpenSetup}
                        >
                            <span aria-hidden="true">⚙</span>
                            <span className="meta-settings-label">Setup</span>
                        </button>
                    </div>

                    <div
                        onKeyDown={handleKeyDown}
                        className="stage-text custom-scrollbar"
                        id="text-display"
                        tabIndex={0}
                        aria-label="Typing area. Click and start typing."
                    >
                        {result}
                    </div>

                    <div className="stage-foot">
                        <span>
                            {test.isQuote ? `Quote ${quoteNumber} of ${test.items.length}` : 'Timer starts on your first key'}
                        </span>
                        <button className="keycap" type="button" onClick={() => update(createSession(test.chars.length))}>
                            <kbd>Tab</kbd> Restart
                        </button>
                    </div>
                </div>
            </section>

            <aside className="rail--stats" aria-label="Live statistics">
                <div className="rail-head">
                    <h2 className="rail-label">Live stats</h2>
                </div>

                <TypingStats time={elapsed} wpm={wpm} accuracy={accuracy} />

                <div className="stats-meta">
                    <div>
                        <span>progress</span>
                        <b>{Math.round(progress)}%</b>
                    </div>
                    <div>
                        <span>remaining</span>
                        <b>{Math.max(limit - session.timer, 0)}s</b>
                    </div>
                </div>
            </aside>
        </>
    )
}
