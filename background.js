chrome.action.onClicked.addListener(async () => {
    const since = Date.now() - 15 * 60 * 1000;

    try {
        await chrome.browsingData.removeHistory({
            since
        });

        await chrome.browsingData.removeDownloads({
            since
        });

        chrome.notifications.create({
            type: "basic",
            iconUrl: "icon.png",
            title: "История очищена",
            message: "Удалены история и загрузки за последние 15 минут"
        });

    } catch (err) {
        chrome.notifications.create({
            type: "basic",
            iconUrl: "icon.png",
            title: "Ошибка",
            message: err.message
        });
    }
});