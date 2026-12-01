import { Header } from "../Components/HeaderComponents/Header"
import { AttemptsTable } from "../Components/HistoryComponents/AttemptsTable"
import { HistoryStats } from "../Components/HistoryComponents/HistoryStats"
import { WpmHistoryChart } from "../Components/HistoryComponents/WpmHistoryChart"
import type { ChangeThemeProps } from "../App"
import { useState } from "react"
import { clearAttempts, getAttempts } from "../utils/attempts"

export function History( { changeTheme } : ChangeThemeProps ) {
    const [attempts, setAttempts] = useState(getAttempts)

    function clearHistory() {
        clearAttempts()
        setAttempts([])
    }

    return (
        <>
            <Header changeTheme={ changeTheme } />
            <main
                aria-label="Typing test history"
            >
                <HistoryStats attempts={attempts} />
                <WpmHistoryChart attempts={attempts} />
                <AttemptsTable attempts={attempts} onClear={clearHistory} />
            </main>
        </>
    )
}
