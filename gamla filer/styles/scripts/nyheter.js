// News: click a card to read the full item in a shared dialog.
const list = document.querySelector(".container-nyheter-content");
const dialog = document.querySelector(".nyhet-dialog");
const dialogDate = document.querySelector(".nyhet-dialog-datum");
const dialogTitle = document.querySelector("#nyhet-dialog-title");
const dialogBody = document.querySelector(".nyhet-dialog-body");
const closeButton = document.querySelector(".nyhet-dialog-close");

if (list && dialog) {
    list.addEventListener("click", (event) => {
        const button = event.target.closest(".card-nyhet-open");
        if (!button) return;

        const card = button.closest(".card-nyhet");
        const time = card.querySelector(".card-nyhet-datum");
        const full = card.querySelector(".card-nyhet-full");

        dialogDate.textContent = time.textContent;
        dialogDate.dateTime = time.dateTime;
        dialogTitle.textContent = button.textContent;
        dialogBody.replaceChildren(...full.cloneNode(true).childNodes);
        dialogBody.scrollTop = 0;

        dialog.showModal();
    });

    closeButton.addEventListener("click", () => dialog.close());

    // Click on the backdrop (outside the dialog box) closes it
    dialog.addEventListener("click", (event) => {
        if (event.target === dialog) dialog.close();
    });
}
