import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const MotionLink = typeof motion.create === 'function' ? motion.create(Link) : Link;

const Button = ({
    children,
    variant = 'primary',
    size = 'md',
    href,
    onClick,
    className = '',
    icon: Icon,
    ...props
}) => {
    const baseStyles =
        "inline-flex items-center justify-center font-medium rounded-lg transition-[color,background-color,border-color,opacity,transform] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg)] disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer";

    const sizeStyles = {
        sm: "h-9 px-3.5 text-sm",
        md: "h-10 px-4 text-sm",
        lg: "h-11 px-5 text-sm",
    };

    const variantStyles = {
        primary:
            "bg-[#eef0f5] text-[#0b0d14] hover:bg-white shadow-[inset_0_1px_0_rgba(255,255,255,0.25)]",
        secondary:
            "bg-[var(--surface)] text-[var(--text-primary)] border border-[var(--hairline-strong)] hover:bg-[var(--raised)]",
        glass:
            "bg-[var(--raised)] text-[var(--text-primary)] border border-[var(--hairline-strong)] hover:border-[var(--text-muted)]",
        ghost:
            "bg-transparent text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--raised)]",
        outline:
            "bg-transparent border border-[var(--hairline-strong)] text-[var(--text-primary)] hover:bg-[var(--raised)]"
    };

    const combinedClassName = `${baseStyles} ${sizeStyles[size]} ${variantStyles[variant] || variantStyles.primary} ${className}`;

    const animationProps = {
        whileTap: { scale: 0.98 }
    };

    const content = (
        <>
            {Icon && <Icon className={`w-4 h-4 ${children ? 'mr-2' : ''}`} strokeWidth={1.5} />}
            {children}
        </>
    );

    if (href) {
        if (href.startsWith('/') && !props.target) {
            return (
                <MotionLink to={href} className={combinedClassName} {...animationProps} {...props}>
                    {content}
                </MotionLink>
            );
        }
        return (
            <motion.a href={href} className={combinedClassName} {...animationProps} {...props}>
                {content}
            </motion.a>
        );
    }

    return (
        <motion.button onClick={onClick} className={combinedClassName} {...animationProps} {...props}>
            {content}
        </motion.button>
    );
};

export default Button;
