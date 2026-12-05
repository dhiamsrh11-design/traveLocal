document.addEventListener("DOMContentLoaded", () => {
  // =========================================
  // 1. INTERACTIVE STAR RATING
  // =========================================
  const starButtons = Array.from(document.querySelectorAll("#starRating .star-btn"));
  let currentRating = 5;

  function renderStars(rating) {
    starButtons.forEach((btn, idx) => {
      btn.classList.toggle("active", idx < rating);
    });
  }

  starButtons.forEach((btn, idx) => {
    const val = idx + 1;
    btn.addEventListener("click", () => {
      currentRating = val;
      renderStars(currentRating);
    });
    btn.addEventListener("mouseenter", () => renderStars(val));
  });

  const starGroup = document.getElementById("starRating");
  if (starGroup) {
    starGroup.addEventListener("mouseleave", () => renderStars(currentRating));
  }

  // =========================================
  // 2. CATEGORY FILTER + LIVE SEARCH
  // =========================================
  const categoryButtons = Array.from(document.querySelectorAll(".cat-item"));
  const foodCards = Array.from(document.querySelectorAll("#foodGrid .food-card"));
  const searchInput = document.getElementById("searchInput");
  let selectedCategory = "all";

  function applyFilters() {
    const query = searchInput ? searchInput.value.trim().toLowerCase() : "";

    foodCards.forEach((card) => {
      const cardCat = (card.dataset.category || "").toLowerCase();
      const cardText = card.innerText.toLowerCase();

      const matchCat = selectedCategory === "all" || cardCat === selectedCategory;
      const matchQuery = !query || cardText.includes(query);

      card.style.display = matchCat && matchQuery ? "flex" : "none";
    });
  }

  categoryButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const cat = (btn.dataset.category || "").toLowerCase();

      if (selectedCategory === cat) {
        selectedCategory = "all";
        btn.classList.remove("selected");
        categoryButtons.forEach((b) => (b.style.opacity = "1"));
      } else {
        selectedCategory = cat;
        categoryButtons.forEach((b) => {
          const isMatch = b === btn;
          b.classList.toggle("selected", isMatch);
          b.style.opacity = isMatch ? "1" : "0.65";
        });
      }

      applyFilters();
    });
  });

  if (searchInput) {
    searchInput.addEventListener("input", applyFilters);
  }

  // =========================================
  // 3. SUBMIT REVIEW -> PREPEND TO ACTIVE REVIEWS
  // =========================================
  const reviewForm = document.getElementById("reviewForm");
  const spotSelect = document.getElementById("spotSelect");
  const reviewComment = document.getElementById("reviewComment");
  const activeReviews = document.getElementById("activeReviews");

  function escapeHtml(text) {
    const div = document.createElement("div");
    div.textContent = text;
    return div.innerHTML;
  }

  if (reviewForm && spotSelect && reviewComment && activeReviews) {
    reviewForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const spot = spotSelect.value;
      const comment = reviewComment.value.trim();

      if (!spot) {
        alert("Please select a food spot first.");
        spotSelect.focus();
        return;
      }

      if (!comment) {
        alert("Please write a short review about your visit.");
        reviewComment.focus();
        return;
      }

      const item = document.createElement("div");
      item.className = "review-item";
      item.innerHTML = `
        <span class="reviewer-avatar" aria-hidden="true">👤</span>
        <p class="review-quote">
          <strong>You (${currentRating}★) says:</strong> &ldquo;${escapeHtml(spot)}: ${escapeHtml(comment)}&rdquo; - Just now
        </p>
      `;

      const subtitle = activeReviews.querySelector(".recent-subtitle");
      if (subtitle) {
        subtitle.insertAdjacentElement("afterend", item);
      } else {
        activeReviews.appendChild(item);
      }

      spotSelect.selectedIndex = 0;
      reviewComment.value = "";
      currentRating = 5;
      renderStars(currentRating);
    });
  }
});