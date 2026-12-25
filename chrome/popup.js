// Opening the popup is what gives access to this one page (activeTab). Nothing runs on any other page, and nothing is sent anywhere.
const note = document.querySelector('#note');
const tricks = document.querySelector('#tricks');

const inPage = async (func, ...args) => {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    const [answer] = await chrome.scripting.executeScript({ target: { tabId: tab.id }, func, args });
    return answer?.result;
};

const letLoose = async () => {
    try {
        const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
        await chrome.scripting.executeScript({ target: { tabId: tab.id }, files: ['little-monster.min.js'] });
        await inPage(() => window.LittleMonster.running || window.LittleMonster.start({ force: true }));
        note.textContent = 'It is on this page. Pick it up, or ask it for something:';
        tricks.hidden = false;
    } catch (e) {
        note.textContent = 'Chrome does not let extensions onto this page. Open an ordinary website and try again.';
    }
};

tricks.addEventListener('click', async (event) => {
    const button = event.target.closest('button');
    if (!button) {
        return;
    }
    if (button.id === 'home') {
        await inPage(() => window.LittleMonster.stop());
        note.textContent = 'It has gone home. Reload the page to call it back.';
        tricks.hidden = true;
        return;
    }
    const can = await inPage((trick) => window.LittleMonster.play(trick), button.dataset.trick);
    note.textContent = can ? 'Watch.' : 'Not possible here right now. Try another one, or scroll a little.';
    if (can && button.dataset.trick === 'pointer') {
        note.textContent = 'Close this, and rest your pointer just above its head.';
    }
});

letLoose();
