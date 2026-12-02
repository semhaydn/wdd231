function escapeHTML(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function getSafeWebsiteUrl(website) {
  if (!website) {
    return null;
  }

  try {
    const parsedUrl = new URL(website);
    return parsedUrl.protocol === "https:" ? parsedUrl.href : null;
  } catch {
    return null;
  }
}

export function initializeResortModal(dialog) {
  dialog.querySelector("[data-close-dialog]").addEventListener("click", () => dialog.close());
  dialog.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      event.preventDefault();
      dialog.close();
    }
  });
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) {
      dialog.close();
    }
  });
}

export function openResortModal(dialog, resort, triggerButton) {
  const dialogContent = dialog.querySelector("#dialog-content");
  const difficulty = resort.difficultyLevels.map((level) => level[0].toUpperCase() + level.slice(1)).join(", ");
  const websiteUrl = getSafeWebsiteUrl(resort.officialWebsite);

  dialogContent.innerHTML = `
    <p class="section-kicker">${escapeHTML(resort.region)} / ${escapeHTML(resort.county)} County</p>
    <h2 id="dialog-title">${escapeHTML(resort.name)}</h2>
    <p>${escapeHTML(resort.description)}</p>
    <dl class="dialog-facts">
      <div><dt>Location</dt><dd>${escapeHTML(resort.location)}</dd></div>
      <div><dt>Altitude range</dt><dd>${resort.altitudeMinM.toLocaleString()}–${resort.altitudeMaxM.toLocaleString()} m</dd></div>
      <div><dt>Approx. piste length</dt><dd>~${escapeHTML(resort.pisteLengthKm)} km</dd></div>
      <div><dt>Marked runs</dt><dd>~${escapeHTML(resort.runCount)}</dd></div>
      <div><dt>Terrain levels</dt><dd>${escapeHTML(difficulty)}</dd></div>
      <div><dt>Beginner area</dt><dd>${resort.beginnerFriendly ? "Yes, check current facilities" : "Not listed as beginner-focused"}</dd></div>
    </dl>
    ${websiteUrl
      ? `<a class="dialog-link" href="${escapeHTML(websiteUrl)}" target="_blank" rel="noopener noreferrer">Visit resort website <span aria-hidden="true">↗</span> (opens in a new tab)</a>`
      : `<p class="small-print">No operator website has been verified for this entry. Check local tourism information before travelling.</p>`}
    <p class="small-print">All figures are approximate reference values, not live operating data. Verify with the resort before booking.</p>
  `;

  dialog.addEventListener("close", () => triggerButton.focus(), { once: true });
  dialog.showModal();
  dialog.querySelector("[data-close-dialog]").focus();
}
