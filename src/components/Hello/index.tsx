import React from 'react';
import styles from './index.module.scss';
import { useLang } from '../../providers/LangPreference';
import { useTimeZone } from '../../providers/UserTimeZone';

type HelloProps = React.HTMLAttributes<HTMLDivElement>;

/** Greeting header with time-aware salutation and mobile menu toggle. */
function Hello(props: HelloProps) {
  const { messages } = useLang();
  const { userHours } = useTimeZone();
  const [openMenu, setOpenMenu] = React.useState<boolean>(false);

  let helloMessage: string;
  if (userHours >= 4 && userHours < 12) {
    helloMessage = messages.hello.morning;
  } else if (userHours >= 12 && userHours < 18) {
    helloMessage = messages.hello.afternoon;
  } else {
    helloMessage = messages.hello.evening;
  }

  React.useEffect(() => {
    const action = openMenu ? 'add' : 'remove';
    document.getElementById('buttonMenu')?.classList[action]('open');
    document.getElementById('sidebar')?.classList[action]('open');
    document.getElementById('overlay-menu')?.classList[action]('open');
  }, [openMenu]);

  return (
    <div {...props}>
      <div className={styles.contentContainer}>
        <h2>
          {helloMessage} 👋<span>,</span>
        </h2>

        <button
          id="buttonMenu"
          onClick={() => setOpenMenu(!openMenu)}
          className={styles.wrapperMenu}
          style={{ display: 'none' }}
        >
          <span id={styles.dash1}></span>
          <span id={styles.dash2}></span>
          <span id={styles.dash3}></span>
        </button>
      </div>
    </div>
  );
}

export default Hello;
