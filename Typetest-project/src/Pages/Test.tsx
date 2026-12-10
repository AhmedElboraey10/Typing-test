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

    // Below 1024px the setup rail becomes a slide-over drawer. Wide screens
    // always show it as a static column, so this state only matters when compact.
    const [ settingsOpen, setSettingsOpen ] = useState<boolean>(false)

    useEffect(() => {
        if (!settingsOpen) return

        const onKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') setSettingsOpen(false)
        }

        document.addEventListener('keydown', onKeyDown)
        return () => document.removeEventListener('keydown', onKeyDown)
    }, [settingsOpen])

    function closeSettings() {
        setSettingsOpen(false)
    }

    return (
        <div className="app-shell">
            <Header changeTheme={ changeTheme } />

            <div
                className={ `drawer-scrim${ settingsOpen ? ' is-open' : '' }` }
                onClick={ closeSettings }
                aria-hidden="true"
            />

            <main aria-label="Typing speed test" className="test-workspace">
                <aside
                    id="config"
                    className={ `rail--settings${ settingsOpen ? ' is-open' : '' }` }
                    aria-label="Test settings"
                >
                    <button
                        className="drawer-close"
                        type="button"
                        aria-label="Close test setup"
                        title="Close test setup"
                        onClick={ closeSettings }
                    >
                        ×
                    </button>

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
                    settingsOpen = { settingsOpen }
                    onOpenSetup={ () => setSettingsOpen(true) }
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
