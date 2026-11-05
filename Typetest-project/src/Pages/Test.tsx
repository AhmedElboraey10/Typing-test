import { Header } from "../Components/HeaderComponents/Header"
import { TestConfigration } from "../Components/TestComponents/TestConfigration"
import { TypingSession } from "../Components/TestComponents/TypingSession"
import type { ChangeThemeProps } from "../App"

export function Test( { changeTheme } : ChangeThemeProps ) {
    return (
        <>
            <Header changeTheme={ changeTheme } />
            <main
                aria-label="Typing speed test"
            >
                <TestConfigration />
                <TypingSession />
            </main>
        </>
    )
}
