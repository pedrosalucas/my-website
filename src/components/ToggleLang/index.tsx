import React from 'react';
import { useLang } from '../../providers/LangPreference';
import styles from './index.module.scss';

/** Toggle switch for switching between Portuguese and English translations. */
function ToggleLang() {
    const { messages, messagesLang, setMessagesLang } = useLang();

    const toggleClick: React.MouseEventHandler<HTMLInputElement> = () => {
        if (messagesLang === 'en-us') {
            setMessagesLang('pt-br');
        } else {
            setMessagesLang('en-us');
        }
    };

    return (
        <div className={styles.firstContainer}>
            <h4>{messages.sidebar.language}:</h4>
            <div className={styles.toggleContainer}>
                <label className={styles.switch}>
                    <input type="checkbox" onClick={toggleClick} />

                    <div className={styles.names}>
                        <p style={messagesLang === 'pt-br' ? { opacity: 1 } : { opacity: 0.5 }}>
                            PT ⚽
                        </p>
                        <p style={messagesLang === 'en-us' ? { opacity: 1 } : { opacity: 0.5 }}>
                            EN 🏈
                        </p>
                    </div>

                    <span
                        id={styles.mark}
                        className={messagesLang === 'en-us' ? styles.markRight : styles.markLeft}
                    ></span>
                </label>
            </div>
        </div>
    );
}

export default ToggleLang;
