const summary = document.querySelector("#match-summary");
const matchList = document.querySelector("#match-list");
const matchEmpty = document.querySelector("#match-empty");
const resultError = document.querySelector("#result-error");
const preferences = new URLSearchParams(window.location.search);

const experienceLabels = {
  beginner: "New to skiing",
  intermediate: "Intermediate",
  advanced: "Advanced"
};
const terrainLabels = {
  gentle: "Gentler slopes",
  varied: "Varied pistes",
  steep: "More challenging terrain"
};
const tripLabels = {
  weekend: "Short weekend",
  longer: "Several days or more"
};
const allowedRegions = [
  "any",
  "Southern Carpathians",
  "Eastern Carpathians",
  "Western Carpathians",
  "Apuseni Mountains"
];

function escapeHTML(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function scoreResort(resort, choices) {
  let score = 0;
  const reasons = [];

  if (choices.experience === "beginner" && resort.beginnerFriendly) {
    score += 3;
    reasons.push("listed as beginner-friendly");
  } else if (choices.experience !== "beginner" && resort.difficultyLevels.includes(choices.experience)) {
    score += 2;
    reasons.push(`includes ${choices.experience} terrain`);
  }

  if (choices.terrain === "gentle" && resort.beginnerFriendly) {
    score += 2;
    reasons.push("has a gentler starting option");
  } else if (choices.terrain === "varied" && resort.difficultyLevels.length >= 3) {
    score += 2;
    reasons.push("offers multiple difficulty levels");
  } else if (choices.terrain === "steep" && resort.difficultyLevels.includes("advanced")) {
    score += 2;
    reasons.push("includes advanced terrain");
  }

  if (choices.trip === "weekend" && resort.pisteLengthKm <= 10) {
    score += 1;
    reasons.push("compact piste area for a short visit");
  } else if (choices.trip === "longer" && resort.pisteLengthKm > 10) {
    score += 1;
    reasons.push("more piste length to explore");
  }

  if (choices.region !== "any" && resort.region === choices.region) {
    score += 3;
    reasons.push("in your preferred region");
  }

  return { resort, score, reasons };
}

function renderMatches(resorts, choices) {
  const matches = resorts
    .map((resort) => scoreResort(resort, choices))
    .sort((first, second) => second.score - first.score || second.resort.pisteLengthKm - first.resort.pisteLengthKm)
    .slice(0, 3);

  matchList.innerHTML = matches.map(({ resort, reasons }) => `
    <article class="match-card">
      <p class="section-kicker">${escapeHTML(resort.region)} · ${escapeHTML(resort.county)}</p>
      <h2>${escapeHTML(resort.name)}</h2>
      <p>${escapeHTML(resort.location)} · top altitude ${resort.altitudeMaxM.toLocaleString()} m · ~${escapeHTML(resort.pisteLengthKm)} km of pistes</p>
      <p class="match-reason">Why it may fit: ${escapeHTML(reasons.length ? reasons.join(", ") : "a Romanian ski area to investigate")}.</p>
      <a href="resorts.html?search=${encodeURIComponent(resort.name)}">View in resort explorer <span aria-hidden="true">→</span></a>
    </article>
  `).join("");

  matchEmpty.hidden = matches.length > 0;
}

async function loadRecommendations() {
  const choices = {
    experience: preferences.get("experience"),
    terrain: preferences.get("terrain"),
    trip: preferences.get("trip"),
    region: preferences.get("region") || "any"
  };
  const isValidSubmission = Object.hasOwn(experienceLabels, choices.experience)
    && Object.hasOwn(terrainLabels, choices.terrain)
    && Object.hasOwn(tripLabels, choices.trip)
    && allowedRegions.includes(choices.region);

  if (!isValidSubmission) {
    resultError.hidden = false;
    return;
  }

  const choiceLabels = [
    experienceLabels[choices.experience],
    terrainLabels[choices.terrain],
    tripLabels[choices.trip],
    choices.region === "any" ? "Any region" : choices.region
  ];
  summary.innerHTML = choiceLabels.map((label) => `<span>${escapeHTML(label)}</span>`).join("");

  try {
    const response = await fetch("data/resorts.json");
    if (!response.ok) {
      throw new Error(`Resort data request failed with status ${response.status}.`);
    }

    const resorts = await response.json();
    if (!Array.isArray(resorts)) {
      throw new TypeError("Resort data is not a list.");
    }

    renderMatches(resorts, choices);
  } catch (error) {
    console.error("Unable to create a resort shortlist.", error);
    resultError.hidden = false;
    resultError.textContent = "We couldn’t create the shortlist. Make sure the project is running from a local web server, then try again.";
  }
}

loadRecommendations();
