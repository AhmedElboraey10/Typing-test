import type { changeConfigProps, userConfiguration } from '../../Pages/Test'

const buttonClass = 'keycap'

const times: { label: string; value: userConfiguration['time'] }[] = [
    { label: '15s', value: '15' },
    { label: '30s', value: '30' },
    { label: '60s', value: '60' },
    { label: '120s', value: '120' }
]

const levels: { label: string; value: userConfiguration['level'] }[] = [
    { label: 'Easy', value: 'easy' },
    { label: 'Medium', value: 'medium' },
    { label: 'Hard', value: 'hard' }
]

const textModes: { label: string; value: userConfiguration['text'] }[] = [
    { label: 'Words', value: 'words' },
    { label: 'Quotes', value: 'quotes' }
]

export function TestConfigration({
    changeTime,
    changeText,
    changeLevel,
    changeNumber,
    changePunctuation,
    userConfigurationState
}: changeConfigProps) {
    return (
        <div id="config">
            <div className="rail-head">
                <h2 className="rail-label">Test setup</h2>
            </div>

            <OptionGroup label="Time" options={times} selected={userConfigurationState.time} onChange={changeTime} />
            <OptionGroup label="Difficulty" options={levels} selected={userConfigurationState.level} onChange={changeLevel} />
            <OptionGroup label="Text" options={textModes} selected={userConfigurationState.text} onChange={changeText} />

            <div className="setting-group">
                <span className="rail-label mb-2 block">Extras</span>
                <div className="flex flex-wrap gap-1.5">
                    <Toggle label="Punctuation" active={userConfigurationState.punctuation} onClick={() => changePunctuation(userConfigurationState.punctuation)} />
                    <Toggle label="Numbers" active={userConfigurationState.number} onClick={() => changeNumber(userConfigurationState.number)} />
                </div>
            </div>
        </div>
    )
}

function OptionGroup<T extends string>({
    label,
    options,
    selected,
    onChange
}: {
    label: string
    options: { label: string; value: T }[]
    selected: T
    onChange: (value: T) => void
}) {
    return (
        <div className="setting-group">
            <span className="rail-label mb-2 block">{label}</span>
            <div className="flex flex-wrap gap-1.5">
                {options.map(option => (
                    <button
                        key={option.value}
                        className={buttonClass}
                        aria-pressed={selected === option.value}
                        type="button"
                        onClick={() => onChange(option.value)}
                    >
                        {option.label}
                    </button>
                ))}
            </div>
        </div>
    )
}

function Toggle({ label, active, onClick }: { label: string; active: boolean; onClick: () => void }) {
    return (
        <button
            className="keycap"
            aria-pressed={active}
            type="button"
            onClick={onClick}
        >
            {label}
        </button>
    )
}
