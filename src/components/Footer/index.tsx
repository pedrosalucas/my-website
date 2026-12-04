import React from 'react';
import { useLang } from '../../providers/LangPreference';

type FooterProps = React.HTMLAttributes<HTMLElement>;

/** Page footer displaying copyright and localized closing message. */
const Footer = (props: FooterProps) => {
    const { messages } = useLang();

    return (
        <footer {...props}>
            <h4 style={{ display: 'flex', flexFlow: 'wrap-reverse', justifyContent: 'center' }}>
                <span>© 2021 Lucas Pedrosa</span>
                <span>&nbsp;&nbsp;|&nbsp;&nbsp;</span>
                <span>{messages.footer} ❤️</span>
            </h4>
        </footer>
    );
};

export default Footer;
