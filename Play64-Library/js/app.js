const GAMES = [
  {
    id: 1,
    title: "The Legend of Zelda: Ocarina of Time",
    genre: "Aventura",
    platform: "Nintendo 64",
    year: 1998,
    description: "Una aventura épica en el reino de Hyrule con el joven Link.",
    image: "assets/logo.svg"
  },
  {
    id: 2,
    title: "Super Mario 64",
    genre: "Plataformas",
    platform: "Nintendo 64",
    year: 1996,
    description: "Mario salta en 3D por primera vez en el castillo de Peach.",
    image: "assets/logo.svg"
  },
  {
    id: 3,
    title: "GoldenEye 007",
    genre: "Shooter",
    platform: "Nintendo 64",
    year: 1997,
    description: "El FPS que definió el multijugador en consolas.",
    image: "assets/logo.svg"
  },
  {
    id: 4,
    title: "Banjo-Kazooie",
    genre: "Plataformas",
    platform: "Nintendo 64",
    year: 1998,
    description: "Aventura colorida con un oso y un pájaro coleccionando jiggies.",
    image: "assets/logo.svg"
  },
  {
    id: 5,
    title: "The Legend of Zelda: Majora's Mask",
    genre: "Aventura",
    platform: "Nintendo 64",
    year: 2000,
    description: "Una historia oscura con ciclos de tres días en Termina.",
    image: "assets/logo.svg"
  },
  {
    id: 6,
    title: "Perfect Dark",
    genre: "Shooter",
    platform: "Nintendo 64",
    year: 2000,
    description: "Secuela espiritual de GoldenEye con agentes y aliens.",
    image: "assets/logo.svg"
  },
  {
    id: 7,
    title: "Star Fox 64",
    genre: "Shoot 'em up",
    platform: "Nintendo 64",
    year: 1997,
    description: "Combates aéreos con el equipo de Star Fox y voces icónicas.",
    image: "assets/logo.svg"
  },
  {
    id: 8,
    title: "Mario Kart 64",
    genre: "Carreras",
    platform: "Nintendo 64",
    year: 1996,
    description: "Carreras caóticas con caparazones y power-ups clásicos.",
    image: "assets/logo.svg"
  }
];

let filteredGames = [...GAMES];
let suggestions = [];
let isDesktopSidebarCollapsed = false;
let isLargeTextActive = false;

const elements = {
  sidebar: document.getElementById("sidebar"),
  mainWrapper: document.getElementById("mainWrapper"),
  sidebarOverlay: document.getElementById("sidebarOverlay"),
  menuToggle: document.getElementById("menuToggle"),
  closeSidebar: document.getElementById("closeSidebar"),
  toggleSidebarDesktop: document.getElementById("toggleSidebarDesktop"),
  toggleFontSize: document.getElementById("toggleFontSize"),
  navLinks: document.querySelectorAll(".nav-link"),
  searchInput: document.getElementById("searchInput"),
  genreFilter: document.getElementById("genreFilter"),
  gamesGrid: document.getElementById("gamesGrid"),
  gamesTableBody: document.getElementById("gamesTableBody"),
  noResults: document.getElementById("noResults"),
  aiPrompt: document.getElementById("aiPrompt"),
  aiSubmit: document.getElementById("aiSubmit"),
  aiLoading: document.getElementById("aiLoading"),
  aiResponse: document.getElementById("aiResponse"),
  suggestForm: document.getElementById("suggestForm"),
  suggestFeedback: document.getElementById("suggestFeedback"),
  suggestionsUl: document.getElementById("suggestionsUl")
};

function init() {
  populateGenreFilter();
  renderGames(filteredGames);
  renderGamesTable(filteredGames);
  setupEventListeners();
  renderSuggestions();
}

function populateGenreFilter() {
  const genres = [...new Set(GAMES.map(g => g.genre))].sort();
  genres.forEach(genre => {
    const option = document.createElement("option");
    option.value = genre;
    option.textContent = genre;
    elements.genreFilter.appendChild(option);
  });
}

function filterGames() {
  const query = elements.searchInput.value.toLowerCase().trim();
  const genre = elements.genreFilter.value;

  filteredGames = GAMES.filter(game => {
    const matchesSearch =
      game.title.toLowerCase().includes(query) ||
      game.description.toLowerCase().includes(query);
    const matchesGenre = !genre || game.genre === genre;
    return matchesSearch && matchesGenre;
  });

  renderGames(filteredGames);
  renderGamesTable(filteredGames);
}

function renderGames(games) {
  elements.gamesGrid.innerHTML = "";

  if (games.length === 0) {
    elements.noResults.hidden = false;
    return;
  }

  elements.noResults.hidden = true;

  games.forEach(game => {
    const card = document.createElement("article");
    card.className = "game-card";
    card.innerHTML = `
      <img src="${game.image}" alt="Portada de ${game.title}" loading="lazy" />
      <div class="game-card-content">
        <h3>${game.title}</h3>
        <p class="game-meta">${game.genre} · ${game.platform} · ${game.year}</p>
        <p>${game.description}</p>
      </div>
    `;
    elements.gamesGrid.appendChild(card);
  });
}

function renderGamesTable(games) {
  elements.gamesTableBody.innerHTML = "";

  if (games.length === 0) {
    elements.gamesTableBody.innerHTML = `
      <tr>
        <td colspan="4">Sin registros para el filtro actual.</td>
      </tr>
    `;
    return;
  }

  games.forEach(game => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${game.title}</td>
      <td>${game.genre}</td>
      <td>${game.platform}</td>
      <td>${game.year}</td>
    `;
    elements.gamesTableBody.appendChild(row);
  });
}

function openSidebar() {
  elements.sidebar.classList.remove("collapsed");
  elements.sidebar.classList.add("open");
  elements.sidebarOverlay.classList.add("active");
  document.body.style.overflow = "hidden";
}

function closeSidebar() {
  elements.sidebar.classList.remove("open");
  elements.sidebarOverlay.classList.remove("active");
  document.body.style.overflow = "";
}

function toggleDesktopSidebar() {
  isDesktopSidebarCollapsed = !isDesktopSidebarCollapsed;
  elements.sidebar.classList.toggle("collapsed", isDesktopSidebarCollapsed);
  elements.mainWrapper.classList.toggle("expanded", isDesktopSidebarCollapsed);
  elements.toggleSidebarDesktop.setAttribute("aria-expanded", String(!isDesktopSidebarCollapsed));
  elements.toggleSidebarDesktop.textContent = isDesktopSidebarCollapsed
    ? "Desplegar menú"
    : "Colapsar menú";
}

function toggleFontSize() {
  isLargeTextActive = !isLargeTextActive;
  document.body.classList.toggle("large-text", isLargeTextActive);
  elements.toggleFontSize.setAttribute("aria-pressed", String(isLargeTextActive));
  elements.toggleFontSize.textContent = isLargeTextActive
    ? "Texto grande: Activado"
    : "Texto grande: Desactivado";
}

function setActiveNav(sectionId) {
  elements.navLinks.forEach(link => {
    link.classList.toggle("active", link.dataset.section === sectionId);
  });
}

const GEMINI_API_KEY = "";

async function getGeminiRecommendation(prompt) {
  if (!GEMINI_API_KEY) {
    throw new Error("No hay una API key de Gemini configurada en js/app.js.");
  }

  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${GEMINI_API_KEY}`;

  const body = {
    contents: [
      {
        parts: [
          {
            text: `Eres un experto en videojuegos, especialmente en clásicos de Nintendo 64 y juegos retro/modernos.
El usuario quiere recomendaciones. Responde en español de forma clara y amigable, listando 3-5 juegos con una breve explicación de por qué encajan.
Si el usuario menciona algo específico, respétalo.

Solicitud del usuario: ${prompt}`
          }
        ]
      }
    ],
    generationConfig: {
      temperature: 0.7,
      maxOutputTokens: 800
    }
  };

  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body)
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.error?.message || `Error ${response.status}`);
  }

  const data = await response.json();
  return data.candidates?.[0]?.content?.parts?.[0]?.text || "No se pudo generar una respuesta.";
}

async function handleAiSubmit() {
  const prompt = elements.aiPrompt.value.trim();
  if (!prompt) {
    elements.aiResponse.hidden = false;
    elements.aiResponse.textContent = "Por favor, escribe qué tipo de juego buscas.";
    return;
  }

  elements.aiSubmit.disabled = true;
  elements.aiLoading.hidden = false;
  elements.aiResponse.hidden = true;

  try {
    const recommendation = await getGeminiRecommendation(prompt);
    elements.aiResponse.textContent = recommendation;
    elements.aiResponse.hidden = false;
  } catch (error) {
    elements.aiResponse.textContent = `Error: ${error.message}`;
    elements.aiResponse.hidden = false;
    console.error(error);
  } finally {
    elements.aiLoading.hidden = true;
    elements.aiSubmit.disabled = false;
  }
}

function handleSuggestSubmit(e) {
  e.preventDefault();

  const name = document.getElementById("gameName").value.trim();
  const genre = document.getElementById("gameGenre").value.trim();
  const platform = document.getElementById("gamePlatform").value.trim();
  const comment = document.getElementById("gameComment").value.trim();

  if (!name || !genre || !platform) return;

  const suggestion = {
    id: Date.now(),
    name,
    genre,
    platform,
    comment,
    date: new Date().toLocaleDateString("es-ES")
  };

  suggestions.unshift(suggestion);
  renderSuggestions();

  elements.suggestFeedback.textContent = `¡Gracias! "${name}" (${platform}) ha sido añadido a las sugerencias.`;
  elements.suggestFeedback.hidden = false;

  elements.suggestForm.reset();

  setTimeout(() => {
    elements.suggestFeedback.hidden = true;
  }, 4000);
}

function renderSuggestions() {
  elements.suggestionsUl.innerHTML = suggestions.length
    ? suggestions
        .map(
          s => `
        <li>
          <strong>${s.name}</strong> (${s.genre} · ${s.platform})
          ${s.comment ? ` — \${s.comment}` : ""}
          <br><small style="color: var(--text-secondary)">${s.date}</small>
        </li>
      `
        )
        .join("")
    : "<li style='color: var(--text-secondary)'>Aún no hay sugerencias.</li>";
}

function setupEventListeners() {
  elements.menuToggle.addEventListener("click", openSidebar);
  elements.closeSidebar.addEventListener("click", closeSidebar);
  elements.sidebarOverlay.addEventListener("click", closeSidebar);
  elements.toggleSidebarDesktop.addEventListener("click", toggleDesktopSidebar);
  elements.toggleFontSize.addEventListener("click", toggleFontSize);

  elements.navLinks.forEach(link => {
    link.addEventListener("click", () => {
      const section = link.dataset.section;
      setActiveNav(section);
      closeSidebar();
    });
  });

  elements.searchInput.addEventListener("input", filterGames);
  elements.genreFilter.addEventListener("change", filterGames);

  elements.aiSubmit.addEventListener("click", handleAiSubmit);
  elements.aiPrompt.addEventListener("keydown", e => {
    if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) {
      handleAiSubmit();
    }
  });

  elements.suggestForm.addEventListener("submit", handleSuggestSubmit);
}

document.addEventListener("DOMContentLoaded", init);
