"use strict";

const contrastButtons = document.querySelectorAll(".contrast-button");
const contrastCards = document.querySelectorAll("[data-contrast]");
const contrastStatus = document.querySelector("#contrast-status");
if (contrastStatus) {
  contrastButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const view = button.dataset.view;
    contrastButtons.forEach((item) => {
      const selected = item === button;
      item.classList.toggle("is-active", selected);
      item.setAttribute("aria-pressed", String(selected));
    });
    contrastCards.forEach((card) => {
      card.hidden = card.dataset.contrast !== view;
    });
    contrastStatus.textContent = view === "chance"
      ? "Die Chancen werden angezeigt."
      : "Die Risiken werden angezeigt.";
  });
  });
  contrastButtons[0]?.click();
}

const glossarySearch = document.querySelector("#glossary-search");
const glossaryItems = [...document.querySelectorAll(".glossary-item")];
const searchCount = document.querySelector("#search-count");
const noResults = document.querySelector("#no-results");

glossarySearch?.addEventListener("input", () => {
  const query = glossarySearch.value.trim().toLocaleLowerCase("de-CH");
  let visibleCount = 0;

  glossaryItems.forEach((item) => {
    const matches = item.dataset.term.includes(query)
      || item.textContent.toLocaleLowerCase("de-CH").includes(query);
    item.hidden = !matches;
    if (matches) visibleCount += 1;
  });

  searchCount.textContent = query
    ? `${visibleCount} ${visibleCount === 1 ? "Begriff" : "Begriffe"} gefunden`
    : `Alle ${glossaryItems.length} Begriffe`;
  noResults.hidden = visibleCount > 0;
});

