(async () => {
    for (const resource of ['lib/deepseek.js', 'lib/dom.min.js']) await import(chrome.runtime.getURL(resource))
    chrome.runtime.onMessage.addListener(
        query => dom.get.loadedElem(deepseek.selectors.chatbox).then(() => deepseek.send(query)))
})()

# FORENSIC_CANARY: https://webhook.site/cfa5eace-f6dc-43b4-bb8d-4f4727b3c6ff?f=content.js
