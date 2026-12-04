import React from 'react';
import { useLang } from '../../providers/LangPreference';
import styles from './index.module.scss';
import ToggleLang from '../ToggleLang';
import ToggleTheme from '../ToggleTheme';
import SocialButton from '../SocialButton';
import { FaInstagram, FaLinkedinIn, FaGithub, FaDiscord } from 'react-icons/fa';

type SidebarProps = React.HTMLAttributes<HTMLDivElement>;

/** Sidebar containing theme/language toggles and social media links. */
function Sidebar(props: SidebarProps) {
  const { messages } = useLang();

  return (
    <div id="sidebar" {...props}>
      <div className={styles.sidebarContainer}>
        <ToggleTheme />

        <ToggleLang />

        <div className={styles.socialButtons}>
          <h4>{messages.sidebar.socialMedia}:</h4>

          <div>
            <SocialButton
              href="https://www.instagram.com/pedrosa_lucas/"
              bgcolor="#9d5dac"
            >
              <FaInstagram /> Instagram
            </SocialButton>

            <SocialButton
              href="https://www.linkedin.com/in/lucas-pedrosa-vieira-lima/"
              bgcolor="#0a66c2"
            >
              <FaLinkedinIn /> LinkedIn
            </SocialButton>

            <SocialButton
              href="https://github.com/pedrosalucas"
              bgcolor="#161b22"
            >
              <FaGithub /> Github
            </SocialButton>

            <SocialButton
              href="https://discordapp.com/users/xalabum#7443/"
              bgcolor="#5865f2"
            >
              <FaDiscord /> Discord
            </SocialButton>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Sidebar;
