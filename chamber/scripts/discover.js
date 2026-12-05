import places from "../data/discover.mjs";

const placeGrid = document.querySelector("#place-grid");
const visitMessage = document.querySelector("#visitMessage");
const dayInMilliseconds = 24 * 60 * 60 * 1000;

function updateVisitMessage() {
    if (!visitMessage) {
        return;
    }

    const now = Date.now();
    let message = "Welcome! Let us know if you have any questions.";

    try {
        const storedVisit = localStorage.getItem("lastVisit");
        const previousVisit = storedVisit === null || storedVisit.trim() === ""
            ? Number.NaN
            : Number(storedVisit);

        if (Number.isFinite(previousVisit) && previousVisit >= 0) {
            const elapsed = Math.max(0, now - previousVisit);
            const daysSinceVisit = Math.floor(elapsed / dayInMilliseconds);

            if (daysSinceVisit === 0) {
                message = "Back so soon! Awesome!";
            } else if (daysSinceVisit === 1) {
                message = "You last visited 1 day ago.";
            } else {
                message = `You last visited ${daysSinceVisit} days ago.`;
            }
        }

        localStorage.setItem("lastVisit", String(now));
    } catch (error) {
        console.warn("Visitor history could not be saved in browser storage.", error);
    }

    visitMessage.textContent = message;
}

function createPlaceCard(place) {
    const card = document.createElement("article");
    card.className = "place-card";
    card.dataset.placeId = place.id;

    const heading = document.createElement("h3");
    heading.textContent = place.name;

    const figure = document.createElement("figure");
    const image = document.createElement("img");
    image.src = new URL(`../images/${place.image}`, import.meta.url).href;
    image.alt = place.imageAlt;
    image.width = 300;
    image.height = 200;
    const isLcpImage = place.id === places[0].id;
    image.loading = isLcpImage ? "eager" : "lazy";
    image.fetchPriority = isLcpImage ? "high" : "auto";
    image.decoding = "async";

    const caption = document.createElement("figcaption");
    const sourceLink = document.createElement("a");
    sourceLink.href = place.imageSource;
    sourceLink.target = "_blank";
    sourceLink.rel = "noopener noreferrer";
    sourceLink.textContent = `Photo: ${place.photographer} (${place.imageLicense})`;

    const imageEdit = document.createElement("span");
    imageEdit.textContent = "Resized and converted to WebP.";
    caption.append(sourceLink, imageEdit);
    figure.append(image, caption);

    const address = document.createElement("address");
    address.textContent = place.address;

    const description = document.createElement("p");
    description.textContent = place.description;

    const learnMoreButton = document.createElement("button");
    learnMoreButton.className = "learn-more";
    learnMoreButton.type = "button";
    learnMoreButton.textContent = "Learn More";
    learnMoreButton.addEventListener("click", () => {
        window.open(place.learnMoreUrl, "_blank", "noopener,noreferrer");
    });

    card.append(heading, figure, address, description, learnMoreButton);
    return card;
}

updateVisitMessage();

if (placeGrid) {
    placeGrid.replaceChildren(...places.map(createPlaceCard));
    placeGrid.setAttribute("aria-busy", "false");
}
