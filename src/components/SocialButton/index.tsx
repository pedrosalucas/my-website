import React from 'react';
import styles from './index.module.scss';

interface SocialButtonProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
    bgcolor?: string;
}

/** Anchor button styled for external social and repository links. */
const SocialButton = ({ bgcolor, className, style, children, ...rest }: SocialButtonProps) => {
    return (
        <a
            target="_blank"
            rel="noopener noreferrer"
            className={className ? `${styles.button} ${className}` : styles.button}
            style={{ backgroundColor: bgcolor, ...style }}
            {...rest}
        >
            {children}
        </a>
    );
};

export default SocialButton;
