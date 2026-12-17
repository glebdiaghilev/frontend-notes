import styles from './Button.module.scss'

const Button = (props) => {
    const {
        className = '',
        type = 'button',
        children,
        isDisabled,
        onClick,
    } = props

    return (
        <button 
            className={`${styles.button} ${className}`}
            type={type}
            disabled={isDisabled}
        >
            {children}
        </button>
    )
}

export default Button