// Mobile hamburger menu: toggles the nav and keeps aria-expanded in sync.
const header = document.querySelector("header");
const toggle = document.querySelector(".nav-toggle");

if (header && toggle) {
    const setOpen = (open) => {
        header.classList.toggle("nav-open", open);
        toggle.setAttribute("aria-expanded", String(open));
        toggle.setAttribute("aria-label", open ? "Stäng meny" : "Öppna meny");
    };

    toggle.addEventListener("click", () => {
        setOpen(toggle.getAttribute("aria-expanded") !== "true");
    });

    // Close after choosing a link
    header.querySelectorAll("nav a").forEach((link) => {
        link.addEventListener("click", () => setOpen(false));
    });

    // Close with Escape and return focus to the button
    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && header.classList.contains("nav-open")) {
            setOpen(false);
            toggle.focus();
        }
    });

    // Reset when the window grows past the mobile breakpoint
    window.matchMedia("(min-width: 769px)").addEventListener("change", (event) => {
        if (event.matches) setOpen(false);
    });
}
