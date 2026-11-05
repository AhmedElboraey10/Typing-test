import { Header } from "../Components/HeaderComponents/Header"
import { TestConfigration } from "../Components/TestComponents/TestConfigration"
import { TypingSession } from "../Components/TestComponents/TypingSession"

export function Test(  ) {
    return (
        <>
            <Header />
            <main
                aria-label="Typing speed test"
            >
                <TestConfigration />
                <TypingSession  />
            </main>
        </>
    )
}
