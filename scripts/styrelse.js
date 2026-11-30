const PLACEHOLDER_PHOTO = "images/profil-silhuett.svg";

const cardList = document.querySelector(".container-styrelse-cards");
const dialog = document.querySelector(".profil-dialog");
const dialogPhoto = dialog.querySelector(".profil-dialog-bild");
const dialogRole = dialog.querySelector(".profil-dialog-roll");
const dialogName = dialog.querySelector("#profil-dialog-namn");
const dialogBody = dialog.querySelector(".profil-dialog-body");
const closeButton = dialog.querySelector(".profil-dialog-close");

// Event delegation: one listener handles every card
cardList.addEventListener("click", (event) => {
    const openButton = event.target.closest(".card-styrelse-open");
    if (!openButton) return;

    const card = openButton.closest(".card-styrelse");
    const role = card.querySelector("h3").textContent;
    const name = openButton.textContent;
    const full = card.querySelector(".card-styrelse-full");

    dialogRole.textContent = role;
    dialogName.textContent = name;

    // Use a real photo if the card has data-photo, otherwise the silhouette
    const photo = card.dataset.photo;
    dialogPhoto.src = photo || PLACEHOLDER_PHOTO;
    dialogPhoto.alt = photo ? `Foto av ${name}` : "";

    // Clone the hidden text so the original card stays untouched
    dialogBody.replaceChildren(...full.cloneNode(true).childNodes);
    dialogBody.scrollTop = 0;

    dialog.showModal();
});

closeButton.addEventListener("click", () => dialog.close());

// The inner wrapper fills the dialog, so a click on the dialog element
// itself can only be a click on the backdrop
dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
});
