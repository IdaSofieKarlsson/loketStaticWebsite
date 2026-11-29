const list = document.querySelector(".container-nyheter-content");
const dialog = document.querySelector(".nyhet-dialog");
const dialogDate = dialog.querySelector(".nyhet-dialog-datum");
const dialogTitle = dialog.querySelector("#nyhet-dialog-title");
const dialogBody = dialog.querySelector(".nyhet-dialog-body");
const closeButton = dialog.querySelector(".nyhet-dialog-close");

// Event delegation: one listener on the list works for 100+ cards
list.addEventListener("click", (event) => {
    const openButton = event.target.closest(".card-nyhet-open");
    if (!openButton) return;

    const card = openButton.closest(".card-nyhet");
    const time = card.querySelector(".card-nyhet-datum");
    const full = card.querySelector(".card-nyhet-full");

    dialogDate.textContent = time.textContent;
    dialogDate.dateTime = time.dateTime;
    dialogTitle.textContent = openButton.textContent;
    // Clone the hidden content so the original card stays untouched
    dialogBody.replaceChildren(...full.cloneNode(true).childNodes);

    dialogBody.scrollTop = 0; // always start at the top of the article
    dialog.showModal();
});

closeButton.addEventListener("click", () => dialog.close());

// The inner wrapper fills the whole dialog, so a click whose target is the
// dialog itself can only be a click on the backdrop
dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
});
