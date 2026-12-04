import type { AppProps } from 'next/app';
import '../styles/globals.css';
import { LangPreference } from '../providers/LangPreference';
import { ThemePreference } from '../providers/ThemePreference';
import { UserTimeZone } from '../providers/UserTimeZone';

/** Root Next.js application component wrapping global context providers. */
function MyApp({ Component, pageProps }: AppProps) {
  return (
    <UserTimeZone>
      <ThemePreference>
        <LangPreference>
          <Component {...pageProps} />
        </LangPreference>
      </ThemePreference>
    </UserTimeZone>
  );
}

export default MyApp;
