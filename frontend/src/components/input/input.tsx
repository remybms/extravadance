import styles from './input.module.css'

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label?: string
    error?: string
}

export default function Input({
    label,
    error,
    id,
    className = '',
    ...props
}: InputProps) {
    const inputId = id ?? label?.toLowerCase().replace(/\s+/g, '-')


    const inputClass = [
        styles.inputField,
        error ? styles.inputFieldError : '',
        className,
    ].filter(Boolean).join(' ')

    return (
        <div className={styles.inputWrapper}>
            {label && (
                <label htmlFor={inputId}>
                    {label}
                </label>
            )}
            <input id={inputId} className={inputClass} {...props} />
            {error && <span>{error}</span>}
        </div>
    )
}