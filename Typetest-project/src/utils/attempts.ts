export type Attempt = {
    id: string
    date: string
    wpm: number
    rawWpm: number
    accuracy: number
    correct: number
    incorrect: number
    total: number
    elapsed: number
    text: string
    statuses: string[]
    config: {
        time: string
        level: string
        text: string
        punctuation: boolean
        number: boolean
    }
}

const attemptsKey = 'typetest-attempts'

export function getAttempts(): Attempt[] {
    try {
        return JSON.parse(localStorage.getItem(attemptsKey) || '[]')
    } catch {
        return []
    }
}

export function getLastAttempt(): Attempt | undefined {
    return getAttempts()[0]
}

export function saveAttempt(attempt: Attempt): void {
    localStorage.setItem(attemptsKey, JSON.stringify([attempt, ...getAttempts()].slice(0, 50)))
}

export function clearAttempts(): void {
    localStorage.removeItem(attemptsKey)
}

export function formatDate(date: string): string {
    return new Date(date).toLocaleString([], {
        dateStyle: 'medium',
        timeStyle: 'short'
    })
}

export function formatConfig(config: Attempt['config']): string {
    return `${config.time}s · ${config.level} · ${config.text}`
}
