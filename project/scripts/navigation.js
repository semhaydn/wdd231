export function initializeNavigation() {
  const toggleButton = document.querySelector(".menu-toggle");
  const navigation = document.querySelector(".primary-nav");
  const navigationLinks = navigation?.querySelectorAll("a");

  if (!toggleButton || !navigation || !navigationLinks) {
    return;
  }

  const smallScreen = window.matchMedia("(max-width: 47.99rem)");

  function setExpanded(isExpanded) {
    toggleButton.setAttribute("aria-expanded", String(isExpanded));
    toggleButton.querySelector(".visually-hidden").textContent = isExpanded
      ? "Close navigation"
      : "Open navigation";
    navigation.dataset.collapsed = String(!isExpanded);
  }

  function applyScreenMode() {
    if (smallScreen.matches) {
      setExpanded(false);
    } else {
      toggleButton.setAttribute("aria-expanded", "false");
      toggleButton.querySelector(".visually-hidden").textContent = "Open navigation";
      delete navigation.dataset.collapsed;
    }
  }

  toggleButton.addEventListener("click", () => {
    setExpanded(toggleButton.getAttribute("aria-expanded") !== "true");
  });

  navigationLinks.forEach((link) => {
    link.addEventListener("click", () => {
      if (smallScreen.matches) {
        setExpanded(false);
      }
    });
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && smallScreen.matches) {
      setExpanded(false);
      toggleButton.focus();
    }
  });

  smallScreen.addEventListener("change", applyScreenMode);
  applyScreenMode();
}
