import { Header } from "../Components/HeaderComponents/Header"
import { TestConfigration } from "../Components/TestComponents/TestConfigration"
import { TypingSession } from "../Components/TestComponents/TypingSession"
import { useEffect, useState } from "react";
import type { ChangeThemeProps } from "../App"

export type userConfiguration = {
    time: '15' | '30' | '60' | '120',
    level: 'easy' | 'medium' | 'hard',
    text: 'words' | 'quotes',
    punctuation: boolean,
    number: boolean
}

export function Test( { changeTheme } : ChangeThemeProps ) {

    const [ userConfigurationState , setUserConfigurationState ] = useState<userConfiguration>(() => ({
        time: localStorage.getItem('time') as userConfiguration['time'] || '60',
        level: localStorage.getItem('level') as userConfiguration['level'] || 'easy',
        text: localStorage.getItem('text') as userConfiguration['text'] || 'words',
        punctuation: localStorage.getItem('punctuation') === 'true',
        number: localStorage.getItem('number') === 'true'
    }))

    function updateConfig<K extends keyof userConfiguration>(key: K, value: userConfiguration[K]) {
        setUserConfigurationState(current => ({ ...current, [key]: value }))
        localStorage.setItem(key, String(value))
    }

    const changeTime = (value: userConfiguration['time']) => updateConfig('time', value)
    const changeLevel = (value: userConfiguration['level']) => updateConfig('level', value)
    const changeText = (value: userConfiguration['text']) => updateConfig('text', value)
    const changePunctuation = (value: boolean) => updateConfig('punctuation', !value)
    const changeNumber = (value: boolean) => updateConfig('number', !value)

    // The setup rail is a full column on wide screens; below 1024px it can be
    // collapsed from the header control so the stage gets the whole width.
    const compactQuery = '(max-width: 1024px)'
    const [ compact, setCompact ] = useState<boolean>(() => window.matchMedia(compactQuery).matches)
    const [ settingsOpen, setSettingsOpen ] = useState<boolean>(() => !window.matchMedia(compactQuery).matches)

    useEffect(() => {
        const media = window.matchMedia(compactQuery)
        const onChange = () => {
            setCompact(media.matches)
            // The toggle disappears on wide screens, so never leave the rail
            // hidden when the layout grows past the compact breakpoint.
            if (!media.matches) setSettingsOpen(true)
        }

        media.addEventListener('change', onChange)
        return () => media.removeEventListener('change', onChange)
    }, [])

    function toggleSettings() {
        setSettingsOpen(open => !open)
    }

    return (
        <div className="app-shell">
            <Header
                changeTheme={ changeTheme }
                settingsOpen={ settingsOpen }
                onToggleSettings={ compact ? toggleSettings : undefined }
            />
            <main
                aria-label="Typing speed test"
                className={ `test-workspace${ settingsOpen ? '' : ' is-settings-hidden' }` }
            >
                <aside className="rail--settings" aria-label="Test settings">
                    <TestConfigration
                        changeTime = {changeTime}
                        changeText = {changeText}
                        changeLevel = {changeLevel}
                        changeNumber = {changeNumber}
                        changePunctuation = {changePunctuation}
                        userConfigurationState = {userConfigurationState}
                    />
                    <p className="rail-tip">
                        Press <kbd>Tab</kbd> to restart without changing your setup. Preferences stick between visits.
                    </p>
                </aside>
                <TypingSession
                    key={ Object.values(userConfigurationState).join('-') }
                    userConfigurationState = {userConfigurationState}
                />
            </main>
            <footer className="status-bar">
                <span className="inline-flex items-center gap-1.5"><kbd>Tab</kbd> restart</span>
                <span className="inline-flex items-center gap-1.5"><kbd>⌫</kbd> fix a letter</span>
                <span className="inline-flex items-center gap-1.5"><kbd>↵</kbd> next quote</span>
                <span className="spacer" />
                <span className="hidden sm:inline">attempts saved locally</span>
            </footer>
        </div>
    )
}

export type changeConfigProps = {
    changeTime: ( value : userConfiguration['time'] ) => void ,
    changeText: ( value : userConfiguration['text'] ) => void ,
    changeLevel: ( value : userConfiguration['level'] ) => void ,
    changeNumber: ( value : userConfiguration['number'] ) => void ,
    changePunctuation: ( value : userConfiguration['punctuation'] ) => void ,
    userConfigurationState: userConfiguration
}
