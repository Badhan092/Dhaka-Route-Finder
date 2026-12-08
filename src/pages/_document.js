
import { Html, Head, Main, NextScript } from 'next/document';

export default function Document() {
    return (
        <Html>
            <Head>
                <link rel="icon" href="./images/favicon.ico" />
                <link rel="shortcut icon" href="./images/favicon.ico" />
            </Head>
            <body>
            <Main />
            <div id="portal-root" />
            <NextScript />
            </body>
        </Html>
    );
}
