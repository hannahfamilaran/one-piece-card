const contents = document.getElementById("contentArea");
const pageText = document.getElementById("pageText");
const loadingBar = document.getElementById("loadingBar");
const searchInput = document.getElementById("searchInput");

let page = 1;
const pageSize = 12;
let allCards = [];
let filteredCards = [];

async function fetchCards() {
  try {
    loadingBar.style.width = "15%";
    contents.innerHTML = "<p class='text-center'>Loading cards...</p>";

    const res = await fetch("https://www.optcgapi.com/api/allSetCards/");
    allCards = await res.json();
    filteredCards = allCards;

    loadingBar.style.width = "60%";
    displayPage(1);
    loadingBar.style.width = "100%";

    setTimeout(() => loadingBar.style.width = "0%", 400);
  } catch (err) {
    contents.innerHTML = "<p class='text-danger text-center'>Failed to load cards.</p>";
    console.error(err);
  }
}

function displayPage(pageNum) {
  contents.innerHTML = "";
  page = pageNum;

  const start = (page - 1) * pageSize;
  const end = start + pageSize;
  const cards = filteredCards.slice(start, end);

  pageText.textContent = `Page ${page}`;

  cards.forEach(card => {
    contents.innerHTML += `
      <div class="col-12 col-sm-6 col-lg-3">
        <div class="card">
          <img 
            src="${card.card_image}" 
            class="card-img"
            alt="${card.card_name}"
            onerror="this.src='https://via.placeholder.com/220x300?text=No+Image'">
          <div class="card-body">
            <h6 class="fw-bold">${card.card_name}</h6>
            <div class="text-muted small">${card.card_type} • ${card.card_rarity}</div>
            <div class="small mt-1">${card.set_name}</div>
          </div>
        </div>
      </div>
    `;
  });
}

function applyFilters() {
  const search = searchInput.value.toLowerCase();

  filteredCards = allCards.filter(card =>
    card.card_name.toLowerCase().includes(search)
  );

  displayPage(1);
}

function nextPage() {
  if (page * pageSize < filteredCards.length) {
    displayPage(page + 1);
  }
}

function prevPage() {
  if (page > 1) {
    displayPage(page - 1);
  }
}

searchInput.addEventListener("input", applyFilters);

fetchCards();
