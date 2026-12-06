// The layout embeds this small controller in the HTML before any launcher can be used.
(() => {
  const dialogId = "portfolio-search";

  function filter(dialog, value) {
    const query = value.trim().toLowerCase();
    let matches = 0;
    for (const item of dialog.querySelectorAll("[data-search-name]")) {
      item.hidden = !item.dataset.searchName.toLowerCase().includes(query);
      if (!item.hidden) matches++;
    }
    dialog.querySelector("[data-no-results]").hidden = matches !== 0;
  }

  function open(dialog) {
    if (dialog.open) return;
    const input = dialog.querySelector('input[type="search"]');
    input.value = "";
    filter(dialog, "");
    dialog.showModal();
    input.focus();
  }

  document.addEventListener("click", (event) => {
    if (!(event.target instanceof Element)) return;
    const dialog = document.getElementById(dialogId);
    if (!dialog) return;
    if (event.target.closest('button[aria-controls="portfolio-search"]')) {
      open(dialog);
    } else if (
      dialog.contains(event.target) &&
      event.target.closest("a, [data-close-search]")
    ) {
      dialog.close();
    }
  });

  document.addEventListener("input", (event) => {
    const input = event.target;
    if (!(input instanceof HTMLInputElement)) return;
    const dialog = input.closest("#portfolio-search");
    if (dialog) filter(dialog, input.value);
  });

  document.addEventListener("keydown", (event) => {
    if (!(event.metaKey || event.ctrlKey) || event.key.toLowerCase() !== "k")
      return;
    const dialog = document.getElementById(dialogId);
    if (!dialog) return;
    event.preventDefault();
    if (event.repeat) return;
    if (dialog.open) dialog.close();
    else open(dialog);
  });
})();
