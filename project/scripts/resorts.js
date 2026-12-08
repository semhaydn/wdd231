import { getFavoriteIds, saveFavoriteIds } from "./storage.js";
import { initializeResortModal, openResortModal } from "./modal.js";

const resortList = document.querySelector("#resort-list");
const filterForm = document.querySelector("#resort-filters");
const searchInput = document.querySelector("#resort-search");
const regionFilter = document.querySelector("#region-filter");
const terrainFilter = document.querySelector("#terrain-filter");
const resultCount = document.querySelector("#results-count");
const noResults = document.querySelector("#no-results");
const loadError = document.querySelector("#load-error");
const dialog = document.querySelector("#resort-dialog");
const savedList = document.querySelector("#saved-list");
const savedEmpty = document.querySelector("#saved-empty");
const storageStatus = document.querySelector("#storage-status");

let allResorts = [];
let favoriteIds = [];

function escapeHTML(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function normalizeSearchText(value) {
  return value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase();
}

function formatDifficulty(levels) {
  return levels.map((level) => `<span class="difficulty-tag">${escapeHTML(level)}</span>`).join("");
}

function renderResortCard(resort) {
  const isFavorite = favoriteIds.includes(resort.id);
  const altitude = resort.altitudeMaxM.toLocaleString();
  const beginnerLabel = resort.beginnerFriendly ? "Beginner-friendly" : "More demanding";

  return `
    <article class="resort-card">
      <div class="card-visual" aria-hidden="true">
        <img src="${escapeHTML(resort.image)}" width="720" height="560" alt="" loading="lazy">
        <span class="card-region">${escapeHTML(resort.region)}</span>
      </div>
      <div class="card-content">
        <h3>${escapeHTML(resort.name)}</h3>
        <p class="card-location">${escapeHTML(resort.location)} · ${escapeHTML(resort.county)} County</p>
        <ul class="card-metrics">
          <li><strong>${altitude} m</strong><span>top altitude</span></li>
          <li><strong>~${escapeHTML(resort.pisteLengthKm)} km</strong><span>piste length</span></li>
          <li><strong>~${escapeHTML(resort.runCount)}</strong><span>marked runs</span></li>
          <li><strong>${beginnerLabel}</strong><span>planning note</span></li>
        </ul>
        <div class="difficulty-tags" aria-label="Listed terrain difficulty">${formatDifficulty(resort.difficultyLevels)}</div>
        <div class="card-actions">
          <button type="button" data-action="details" data-id="${escapeHTML(resort.id)}">Resort details</button>
          <button type="button" data-action="favorite" data-id="${escapeHTML(resort.id)}" aria-pressed="${isFavorite}">
            ${isFavorite ? "Saved ✓" : "Save resort"}
          </button>
        </div>
      </div>
    </article>
  `;
}

function renderResorts(resorts, sortByLength = false) {
  const displayResorts = sortByLength
    ? [...resorts].sort((first, second) => second.pisteLengthKm - first.pisteLengthKm)
    : resorts;
  resortList.innerHTML = displayResorts.map(renderResortCard).join("");
  noResults.hidden = displayResorts.length > 0;
  resultCount.textContent = `${displayResorts.length} ski ${displayResorts.length === 1 ? "area" : "areas"}${sortByLength && displayResorts.length ? " · longest piste areas first" : ""}`;
}

function renderSavedResorts() {
  const savedResorts = allResorts.filter((resort) => favoriteIds.includes(resort.id));
  savedList.innerHTML = savedResorts.map((resort) => `
    <article class="saved-item">
      <div>
        <h3>${escapeHTML(resort.name)}</h3>
        <p>${escapeHTML(resort.region)} · ~${escapeHTML(resort.pisteLengthKm)} km of piste</p>
      </div>
      <button type="button" data-action="remove-favorite" data-id="${escapeHTML(resort.id)}">Remove</button>
    </article>
  `).join("");
  savedEmpty.hidden = savedResorts.length > 0;
}

function applyFilters() {
  const query = normalizeSearchText(searchInput.value.trim());
  const selectedRegion = regionFilter.value;
  const selectedExperience = terrainFilter.value;
  const visibleResorts = allResorts.filter((resort) => {
    const searchableText = normalizeSearchText(`${resort.name} ${resort.county} ${resort.location} ${resort.region}`);
    const matchesSearch = !query || searchableText.includes(query);
    const matchesRegion = !selectedRegion || resort.region === selectedRegion;
    const matchesExperience = !selectedExperience
      || (selectedExperience === "beginner" && resort.beginnerFriendly)
      || (selectedExperience !== "beginner" && resort.difficultyLevels.includes(selectedExperience));

    return matchesSearch && matchesRegion && matchesExperience;
  });

  renderResorts(visibleResorts, new URLSearchParams(window.location.search).get("sort") === "length");
}

function populateRegions() {
  const regions = [...new Set(allResorts.map((resort) => resort.region))].sort();
  regions.forEach((region) => {
    const option = document.createElement("option");
    option.value = region;
    option.textContent = region;
    regionFilter.append(option);
  });
}

function updateFavorite(resortId, shouldSave) {
  favoriteIds = shouldSave
    ? [...new Set([...favoriteIds, resortId])]
    : favoriteIds.filter((id) => id !== resortId);
  const wasSaved = saveFavoriteIds(favoriteIds);
  storageStatus.textContent = wasSaved
    ? ""
    : "Your shortlist is available during this visit, but this browser could not save it for your next visit.";
  storageStatus.hidden = wasSaved;
  applyFilters();
  renderSavedResorts();
}

function handleResortAction(event) {
  const button = event.target.closest("button[data-action]");
  if (!button) {
    return;
  }

  const resort = allResorts.find((item) => item.id === button.dataset.id);
  if (!resort) {
    return;
  }

  if (button.dataset.action === "details") {
    openResortModal(dialog, resort, button);
  } else if (button.dataset.action === "favorite") {
    updateFavorite(resort.id, !favoriteIds.includes(resort.id));
  } else if (button.dataset.action === "remove-favorite") {
    updateFavorite(resort.id, false);
  }
}

async function loadResorts() {
  try {
    const response = await fetch("data/resorts.json");
    if (!response.ok) {
      throw new Error(`Resort data request failed with status ${response.status}.`);
    }

    const resorts = await response.json();
    if (!Array.isArray(resorts) || resorts.length < 15) {
      throw new TypeError("Resort data must contain at least 15 entries.");
    }

    allResorts = resorts;
    favoriteIds = getFavoriteIds();
    populateRegions();

    const query = new URLSearchParams(window.location.search);
    searchInput.value = query.get("search") || "";
    regionFilter.value = query.get("region") || "";
    terrainFilter.value = query.get("experience") || "";
    applyFilters();
    renderSavedResorts();
  } catch (error) {
    console.error("Unable to load the Romanian ski resort data.", error);
    loadError.hidden = false;
    resultCount.textContent = "Resort information is unavailable.";
  }
}

filterForm.addEventListener("input", applyFilters);
filterForm.addEventListener("change", applyFilters);
filterForm.addEventListener("reset", () => {
  window.setTimeout(() => {
    const sort = new URLSearchParams(window.location.search).get("sort");
    if (sort === "length") {
      window.history.replaceState({}, "", window.location.pathname);
    }
    applyFilters();
  });
});
resortList.addEventListener("click", handleResortAction);
savedList.addEventListener("click", handleResortAction);
initializeResortModal(dialog);
loadResorts();
