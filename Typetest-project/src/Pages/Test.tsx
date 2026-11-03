import { Header } from "../Components/HeaderComponents/Header"
import { TestConfigration } from "../Components/TestComponents/TestConfigration"
import { TypingSession } from "../Components/TestComponents/TypingSession"

export function Test () {
    return (
        <div className="mx-auto min-h-screen max-w-[900px] px-4 pt-5 pb-12 font-sora text-[15px] leading-[1.5]">
            <Header />
            <main aria-label="Typing speed test">
                <TestConfigration />
                <TypingSession />
            </main>
        </div>
    )
}
