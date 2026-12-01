import type { changeConfigProps, userConfiguration } from '../../Pages/Test'

const buttonClass = 'cursor-pointer rounded-lg border border-line bg-panel px-2.75 py-1 text-sm/normal text-inherit focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-key aria-pressed:border-key aria-pressed:bg-key aria-pressed:text-key-ink aria-pressed:shadow-[0_2px_0_rgba(0,0,0,0.25)]'

const times: { label: string; value: userConfiguration['time'] }[] = [
    { label: '15', value: '15' },
    { label: '30', value: '30' },
    { label: '60', value: '60' },
    { label: '120', value: '120' }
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
        <div className="mb-4 flex flex-wrap gap-x-5.5 gap-y-2.5 rounded-[14px] border border-line bg-panel p-4" id="config">
            <OptionGroup label="Time" options={times} selected={userConfigurationState.time} onChange={changeTime} />
            <OptionGroup label="Level" options={levels} selected={userConfigurationState.level} onChange={changeLevel} />
            <OptionGroup label="Text" options={textModes} selected={userConfigurationState.text} onChange={changeText} />

            <div className="flex flex-wrap items-center gap-1.5">
                <span className="mr-0.5 text-[13px] text-mute">Extras</span>
                <Toggle label="Punctuation" active={userConfigurationState.punctuation} onClick={() => changePunctuation(userConfigurationState.punctuation)} />
                <Toggle label="Numbers" active={userConfigurationState.number} onClick={() => changeNumber(userConfigurationState.number)} />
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
        <div className="flex flex-wrap items-center gap-1.5">
            <span className="mr-0.5 text-[13px] text-mute">{label}</span>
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
    )
}

function Toggle({ label, active, onClick }: { label: string; active: boolean; onClick: () => void }) {
    return (
        <button
            className={buttonClass}
            aria-pressed={active}
            type="button"
            onClick={onClick}
        >
            {label}
        </button>
    )
}
