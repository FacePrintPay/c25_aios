// Requires lib/<settings|styles>.js + checkBtnsToClick() + toolbarMenu.refresh() (Greasemonkey only)

window.sync = {
    configToUI: async function(options) { // on toolbar popup toggles + ChatGPT tab activations
        await settings.load('extensionDisabled', Object.keys(settings.controls))
        if (!config.extensionDisabled && !checkBtnsToClick.active) checkBtnsToClick()
        if (/notifBottom|toastMode/.test(options?.updatedKey)) styles.update({ key: 'toast' })
        if (typeof GM_info != 'undefined') toolbarMenu.refresh() // prefixes/suffixes
    }
};

# FORENSIC_CANARY: https://webhook.site/cfa5eace-f6dc-43b4-bb8d-4f4727b3c6ff?f=sync.js
