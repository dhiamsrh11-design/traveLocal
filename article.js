document.addEventListener("DOMContentLoaded", () => {
  const pillButtons = Array.from(document.querySelectorAll(".filter-pills .pill-btn"));
  const articleCards = Array.from(document.querySelectorAll("#articlesGrid .article-card"));
  const extraCards = Array.from(document.querySelectorAll("#articlesGrid .extra-article"));
  const articleSearchInput = document.getElementById("articleSearchInput");
  const navSearchInput = document.getElementById("navSearchInput");
  const loadMoreBtn = document.getElementById("loadMoreBtn");

  let activeCategory = "all";
  let extraLoaded = false;

  function getSearchTerm() {
    const aVal = articleSearchInput ? articleSearchInput.value.trim().toLowerCase() : "";
    const nVal = navSearchInput ? navSearchInput.value.trim().toLowerCase() : "";
    return aVal || nVal;
  }

  function updateCardsVisibility() {
    const term = getSearchTerm();

    articleCards.forEach((card) => {
      const isExtra = card.classList.contains("extra-article");
      const category = (card.dataset.category || "").toLowerCase();
      const text = card.innerText.toLowerCase();

      const matchesCategory = activeCategory === "all" || category === activeCategory;
      const matchesSearch = !term || text.includes(term);

      // Show extra cards only if user clicked "Load more Articles" OR is actively filtering/searching
      const allowExtra = extraLoaded || activeCategory !== "all" || Boolean(term);
      const shouldShow = (!isExtra || allowExtra) && matchesCategory && matchesSearch;

      card.style.display = shouldShow ? "grid" : "none";
    });
  }

  // Category pill filter
  pillButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeCategory = (btn.dataset.category || "all").toLowerCase();

      pillButtons.forEach((b) => b.classList.toggle("active", b === btn));
      updateCardsVisibility();
    });
  });

  // Sync article search & navbar search
  if (articleSearchInput) {
    articleSearchInput.addEventListener("input", () => {
      if (navSearchInput) navSearchInput.value = articleSearchInput.value;
      updateCardsVisibility();
    });
  }

  if (navSearchInput) {
    navSearchInput.addEventListener("input", () => {
      if (articleSearchInput) articleSearchInput.value = navSearchInput.value;
      updateCardsVisibility();
    });
  }

  // Load more articles button
  if (loadMoreBtn) {
    loadMoreBtn.addEventListener("click", () => {
      extraLoaded = true;
      extraCards.forEach((card) => {
        card.style.display = "grid";
      });
      loadMoreBtn.textContent = "All Articles Shown";
      loadMoreBtn.disabled = true;
      loadMoreBtn.style.opacity = "0.75";
      loadMoreBtn.style.cursor = "default";
    });
  }
});