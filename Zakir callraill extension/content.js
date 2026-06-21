function parseFormData(data) {

    const result = {};

    for (let i = 0; i < data.length; i++) {

        if (data[i + 1] === "\t") {

            const key = data[i]?.trim();
            const value = data[i + 2]?.trim();

            if (key) {
                result[key] = value;
            }
        }
    }

    return result;
}

document.addEventListener("click", (event) => {

    const qualifiedlead = event.target.closest(
        "i.tooltip-overlay-wrapper.icon-good-lead.u-margin-right-10.lead-button.good-lead-button.ng-star-inserted"
    );

    if (!qualifiedlead) return;

    if (qualifiedlead.classList.contains("is-active")) return;

    setTimeout(() => {

        const rawData = document
            .querySelector("an-reports-form-capture-event > div > div")
            ?.innerText
            ?.split("\n");

        if (!rawData) return;

        const parsedData = parseFormData(rawData);

        const leadValueEl = document.querySelector('input[placeholder="Value"], input[type="text"]');
        const LeadValue = leadValueEl ? Number(leadValueEl.value.replace(/,/g, '')) : 0;

        parsedData.LeadValue = LeadValue;

        const utmString = document.querySelector("span.break-all")?.innerText || "";

        const utmObject = {};
        if (utmString.includes("&")) {
            utmString.split("&").forEach(pair => {
                const [key, value] = pair.split("=");
                if (key && value) {
                    utmObject[key] = decodeURIComponent(value);
                }
            });
        }

        parsedData.utmData = utmObject;

        chrome.runtime.sendMessage({
            type: "SEND_LEAD",
            payload: parsedData
        });

    }, 2000);
});
