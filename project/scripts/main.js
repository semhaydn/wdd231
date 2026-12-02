import { initializeNavigation } from "./navigation.js";

initializeNavigation();

const yearElement = document.querySelector("[data-current-year]");
if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

const modifiedElement = document.querySelector("[data-last-modified]");
if (modifiedElement) {
  const modifiedDate = new Date(document.lastModified);
  if (!Number.isNaN(modifiedDate.valueOf())) {
    modifiedElement.dateTime = modifiedDate.toISOString().slice(0, 10);
    modifiedElement.textContent = modifiedDate.toLocaleDateString(undefined, {
      year: "numeric",
      month: "short",
      day: "numeric"
    });
  } else {
    modifiedElement.textContent = "Date unavailable";
  }
}
