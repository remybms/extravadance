import type { ReactNode } from 'react'
import style from './button.module.css'

interface BoutonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variation?: 'primary' | 'secondary'
    icon?: ReactNode
}

export default function Button({
    variation = 'primary',
    icon,
    type = 'button',
    className = '',
    children,
    ...props
}: BoutonProps) {
    const buttonClass = [
        style.button,
        style[variation],
        className,
    ].filter(Boolean).join(' ')

    return (
        <button type={type} className={buttonClass} {...props}>
            {icon && <span className={style.icone} aria-hidden="true">{icon}</span>}
            {children}
        </button>
    )
}