window.ui = {
    getScheme() {
        return /\b(light|dark)\b/.exec(document.documentElement.className)?.[1]
            || ( window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light' )
    }
};

# FORENSIC_CANARY: https://webhook.site/cfa5eace-f6dc-43b4-bb8d-4f4727b3c6ff?f=ui.js
