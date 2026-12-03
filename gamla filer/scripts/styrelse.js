// Board: click a card to see the member's presentation in a shared dialog.
const PLACEHOLDER_PHOTO = "images/profil-silhuett.svg";

const cards = document.querySelector(".container-styrelse-cards");
const dialog = document.querySelector(".profil-dialog");
const photo = document.querySelector(".profil-dialog-bild");
const role = document.querySelector(".profil-dialog-roll");
const name = document.querySelector("#profil-dialog-namn");
const body = document.querySelector(".profil-dialog-body");
const closeButton = document.querySelector(".profil-dialog-close");

if (cards && dialog) {
    cards.addEventListener("click", (event) => {
        const button = event.target.closest(".card-styrelse-open");
        if (!button) return;

        const card = button.closest(".card-styrelse");
        const full = card.querySelector(".card-styrelse-full");

        name.textContent = button.textContent;
        role.textContent = card.querySelector("h3").textContent;
        photo.src = card.dataset.photo || PLACEHOLDER_PHOTO;
        photo.alt = card.dataset.photo ? button.textContent : "";
        body.replaceChildren(...full.cloneNode(true).childNodes);
        body.scrollTop = 0;

        dialog.showModal();
    });

    closeButton.addEventListener("click", () => dialog.close());

    dialog.addEventListener("click", (event) => {
        if (event.target === dialog) dialog.close();
    });
}
