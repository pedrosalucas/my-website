import React from 'react';
import { useTimeZone } from '../../providers/UserTimeZone';
import type { TimeOfDay } from '../../types/preferences';
import styles from './index.module.scss';

/** Renders a top gradient bar styled according to the user's local time of day. */
function TopGradient() {
    const { userHours } = useTimeZone();
    const [userTime, setUserTime] = React.useState<TimeOfDay | null>(null);

    React.useEffect(() => {
        if (userHours >= 4 && userHours < 12) {
            setUserTime('morning');
        } else if (userHours >= 12 && userHours < 18) {
            setUserTime('afternoon');
        } else {
            setUserTime('night');
        }
    }, [userHours]);

    return (
        <span data-time={userTime ?? undefined} className={styles.containerGradient}></span>
    );
}

export default TopGradient;
