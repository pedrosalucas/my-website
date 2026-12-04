import { Html, Head, Main, NextScript } from 'next/document';

const themeInitScript = `
  (function() {
    try {
      var theme = localStorage.getItem('theme');
      if (theme === 'theme-light' || theme === 'theme-dark') {
        document.body.className = theme;
      } else {
        document.body.className = 'theme-dark';
      }
    } catch (e) {
      document.body.className = 'theme-dark';
    }
  })();
`;

/** Custom Next.js Document that applies the persisted theme before hydration. */
export default function Document() {
  return (
    <Html>
      <Head />
      <body>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
