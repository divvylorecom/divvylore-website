import { createGlobalStyle } from "styled-components";

/**
 * The site's look. Everything that differs between divvylore.com and openhlink.com is in the first
 * block of variables; the rest of the code is the same on both sites.
 */
export const Styles = createGlobalStyle`
    :root {
        /* Site: Divvylore. Ink and accent from the logo; fonts shared with blog.divvylore.com. */
        --accent: #6a1bc4;
        --accent-strong: #55119f;
        --accent-tint: #f3ecfc;
        --accent-line: #dccbf5;
        --accent-2: #d63a4a;
        --font-sans: 'Libre Franklin', system-ui, -apple-system, 'Segoe UI', sans-serif;
        --font-display: 'PT Serif', Georgia, 'Times New Roman', serif;
        --display-weight: 700;
        --display-tracking: -0.015em;

        /* Shared */
        --bg-page: #fbfaf7;
        --bg-band: #f3f1ec;
        --bg-card: #ffffff;
        --ink: #18161d;
        --text-primary: #18161d;
        --text-secondary: #46434f;
        --text-muted: #6b6775;
        --line: #e6e2da;
        --line-strong: #d3cec4;
        --ok: #1f7a4d;
        --radius-sm: 6px;
        --radius-md: 10px;
        --radius-lg: 14px;
        --shadow-shot: 0 1px 2px rgba(24, 22, 29, 0.06), 0 12px 32px -12px rgba(24, 22, 29, 0.22);
        --header-offset: 4.5rem;
        --measure: 1160px;
    }

    html,
    body,
    a,
    button,
    input,
    textarea {
        font-family: var(--font-sans);
    }

    html {
        scroll-behavior: smooth;
        scroll-padding-top: var(--header-offset);
    }

    body {
        margin: 0;
        padding: 0;
        background: var(--bg-page);
        color: var(--text-primary);
        overflow-x: hidden;
        min-height: 100vh;
        font-size: 17px;
        line-height: 1.6;
        text-rendering: optimizeLegibility;
        -webkit-font-smoothing: antialiased;
    }

    * {
        box-sizing: border-box;
    }

    img,
    svg,
    video {
        max-width: 100%;
        height: auto;
    }

    h1,
    h2,
    h3,
    h4,
    h5,
    h6 {
        margin: 0;
        color: var(--ink);
    }

    p {
        margin: 0;
        line-height: 1.65;
        color: var(--text-secondary);
    }

    a {
        color: inherit;
        text-decoration: none;
    }

    :focus-visible {
        outline: 2px solid var(--accent);
        outline-offset: 3px;
        border-radius: 4px;
    }

    ::selection {
        background: var(--accent-line);
        color: var(--ink);
    }

    @media (prefers-reduced-motion: reduce) {
        html {
            scroll-behavior: auto;
        }

        *,
        *::before,
        *::after {
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: 0.01ms !important;
        }
    }
`;
