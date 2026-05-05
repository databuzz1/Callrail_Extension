chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {

    if (message.type === "SEND_LEAD") {

        fetch("https://sst.hangmanmountinstall.com/webhook?v=2&event_name=form-submission", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(message.payload)
        })
        .then(res => res.json())
        .then(data => {
            console.log("Server Response:", data);
        })
        .catch(err => {
            console.error("Webhook Error:", err);
        });
    }
});