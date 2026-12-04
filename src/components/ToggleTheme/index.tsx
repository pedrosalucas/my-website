import React from 'react';
import { useLang } from '../../providers/LangPreference';
import { useTheme } from '../../providers/ThemePreference';
import styles from './index.module.scss';

/** Toggle switch for switching between light and dark themes. */
function ToggleTheme() {
    const { messages } = useLang();
    const { currentTheme, setCurrentTheme } = useTheme();

    const toggleClick: React.MouseEventHandler<HTMLInputElement> = () => {
        if (currentTheme === 'theme-dark') {
            setCurrentTheme('theme-light');
        } else {
            setCurrentTheme('theme-dark');
        }
    };

    return (
        <div className={styles.firstContainer}>
            <h4>{messages.sidebar.theme}:</h4>
            <div className={styles.toggleContainer}>
                <label className={styles.switch}>
                    <input type="checkbox" onClick={toggleClick} />

                    <div className={styles.names}>
                        <p style={currentTheme === 'theme-light' ? { opacity: 1 } : { opacity: 0.5 }}>
                            Light {currentTheme === 'theme-light' ? '☀️' : '🌤️'}
                        </p>
                        <p style={currentTheme === 'theme-dark' ? { opacity: 1 } : { opacity: 0.5 }}>
                            Dark {currentTheme === 'theme-dark' ? '🌕' : '🌑'}
                        </p>
                    </div>

                    <span
                        id={styles.mark}
                        className={currentTheme === 'theme-dark' ? styles.markRight : styles.markLeft}
                    ></span>
                </label>
            </div>
        </div>
    );
}

export default ToggleTheme;
