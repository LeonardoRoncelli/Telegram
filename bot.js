import fetch from "node-fetch";

let lastUpdateId = 0;
let running = false;
let interval = null;

async function getUpdates(token) {
    const url = `https://api.telegram.org/bot${token}/getUpdates?offset=${lastUpdateId + 1}`;
    const res = await fetch(url);
    return res.json();
}

async function sendMessage(token, chatId, text) {
    const url = `https://api.telegram.org/bot${token}/sendMessage`;
    await fetch(url, {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({
            chat_id: chatId,
            text: text
        })
    });
}

export function startBot(token) {
    if (running) return;

    running = true;
    console.log("BOT AVVIATO");

    interval = setInterval(async () => {
        const data = await getUpdates(token);

        if (data.result.length > 0) {
            for (let update of data.result) {
                lastUpdateId = update.update_id;

                const chatId = update.message.chat.id;
                const text = update.message.text;

                console.log("Messaggio ricevuto:", text);

                await sendMessage(token, chatId, "Hai scritto: " + text);
            }
        }
    }, 1000);
}

export function stopBot() {
    running = false;
    clearInterval(interval);
    console.log("BOT FERMATO");
}

export function isRunning() {
    return running;
}
