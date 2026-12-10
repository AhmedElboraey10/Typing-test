import content from '../content.json'
import type { userConfiguration } from '../Pages/Test'
import type { Attempt } from './attempts'

export const typingStyles = {
    untouched: 'text-mute',
    correct: 'text-ink',
    incorrect: 'rounded-sm bg-bad-bg text-bad'
} as const

type Extras = 'plain' | 'punctuation' | 'numbers' | 'punctuationAndNumbers'

export type TypingTest = {
    items: string[]
    text: string
    chars: string[]
    isQuote: boolean
    starts: number[]
}

export type TypingSessionState = {
    timer: number
    index: number
    started: boolean
    finished: boolean
    mistakes: number
    statuses: string[]
}

export function getTypingTest(config: userConfiguration): TypingTest {
    const isQuote = config.text === 'quotes'
    const separator = isQuote ? '\n' : ' '
    const items = content[config.text][config.level][getExtras(config)]
    const text = items.join(separator)

    return {
        items,
        text,
        chars: text.split(''),
        isQuote,
        starts: getStarts(items, separator)
    }
}

export function createSession(length: number): TypingSessionState {
    return {
        timer: 0,
        index: 0,
        started: false,
        finished: false,
        mistakes: 0,
        statuses: emptyStatuses(length)
    }
}

export function applyKey(session: TypingSessionState, key: string, chars: string[]): TypingSessionState {
    if (key === 'Tab') return createSession(chars.length)

    if (key === 'Backspace') {
        if (session.index === 0) return session

        const previous = session.index - 1
        const statuses = [...session.statuses]
        const removedMistake = statuses[previous] === typingStyles.incorrect
        statuses[previous] = typingStyles.untouched

        return {
            ...session,
            index: previous,
            mistakes: removedMistake ? Math.max(session.mistakes - 1, 0) : session.mistakes,
            statuses
        }
    }

    if (session.finished || session.index >= chars.length) return session

    // Sentence breaks in quotes mode are real characters. Ignore every other
    // key until Enter is pressed, so the caret stays at the end of the current
    // quote instead of sliding into the next one.
    if (chars[session.index] === '\n') {
        if (key !== 'Enter') return session

        const statuses = [...session.statuses]
        statuses[session.index] = typingStyles.correct

        return {
            ...session,
            index: session.index + 1,
            started: true,
            statuses
        }
    }

    const expected = chars[session.index]
    if (key.length !== 1) return session

    const isCorrect = key === expected
    const statuses = [...session.statuses]
    statuses[session.index] = isCorrect ? typingStyles.correct : typingStyles.incorrect

    return {
        ...session,
        index: session.index + 1,
        started: true,
        mistakes: session.mistakes + (isCorrect ? 0 : 1),
        statuses
    }
}

export function getCurrentItem(test: TypingTest, index: number): number {
    return test.items.findIndex((item, itemIndex) => index <= test.starts[itemIndex] + item.length)
}

// Number of quote sentences revealed up front. Whole items are always rendered
// (never half a sentence); this is tuned for the taller typing stage so the
// visible block stays filled without clipping the next quote.
const minVisibleQuotes = 6

export function getVisibleItems(test: TypingTest, currentItem: number): string[] {
    return test.isQuote ? test.items.slice(0, Math.max(minVisibleQuotes, currentItem + 1)) : test.items
}

export function getStats(session: TypingSessionState) {
    const correct = session.statuses.filter(status => status === typingStyles.correct).length
    const wpm = session.timer ? Math.round(correct / 5 / (session.timer / 60)) : 0
    const accuracy = session.index ? Math.round(correct / session.index * 100) : 0
    return { correct, wpm, accuracy }
}

export function createAttempt(session: TypingSessionState, test: TypingTest, config: userConfiguration, elapsed: number): Attempt {
    const seconds = Math.max(elapsed, 1)
    const minutes = seconds / 60
    const correct = session.statuses.filter(status => status === typingStyles.correct).length

    return {
        id: `${Date.now()}`,
        date: new Date().toISOString(),
        wpm: Math.round(correct / 5 / minutes),
        rawWpm: Math.round(session.index / 5 / minutes),
        accuracy: session.index ? Math.round(correct / session.index * 100) : 0,
        correct,
        incorrect: session.mistakes,
        total: session.index,
        elapsed: seconds,
        text: test.text,
        statuses: session.statuses,
        config
    }
}

function getExtras({ punctuation, number }: userConfiguration): Extras {
    if (punctuation && number) return 'punctuationAndNumbers'
    if (punctuation) return 'punctuation'
    if (number) return 'numbers'
    return 'plain'
}

function getStarts(items: string[], separator: string): number[] {
    let position = 0

    return items.map(item => {
        const start = position
        position += item.length + separator.length
        return start
    })
}

function emptyStatuses(length: number): string[] {
    return Array(length).fill(typingStyles.untouched)
}
