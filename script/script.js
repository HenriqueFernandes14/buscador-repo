const searchInput = document.querySelector("#repository-search");
const statusContainer = document.querySelector("#status");
const resultsContainer = document.querySelector("#repository-results");

const GITHUB_SEARCH_URL = "https://api.github.com/search/repositories";

function createTextElement(tagName, className, text) {
  const element = document.createElement(tagName);
  element.className = className;
  element.textContent = text;
  return element;
}

function formatStarCount(count) {
  const value = Number.isFinite(count) ? count : 0;
  return new Intl.NumberFormat("pt-BR", {
    notation: "compact",
    maximumFractionDigits: 1,
  }).format(value);
}

function createRepositoryCard(repository) {
  const card = document.createElement("article");
  card.className = "repository-card";

  const author = document.createElement("div");
  author.className = "repository-author";

  const avatar = document.createElement("img");
  avatar.className = "repository-author-avatar";
  avatar.src = repository.owner?.avatar_url || "";
  avatar.alt = `Foto de perfil de ${repository.owner?.login || "autor desconhecido"}`;
  avatar.loading = "lazy";

  const authorName = createTextElement(
    "span",
    "repository-author-name",
    repository.owner?.login || "Autor desconhecido",
  );
  author.append(avatar, authorName);

  const name = createTextElement(
    "h2",
    "repository-name",
    repository.name || "Repositório sem nome",
  );

  const description = createTextElement(
    "p",
    "repository-description",
    repository.description || "Descrição não disponível.",
  );

  const details = document.createElement("div");
  details.className = "repository-details";

  const language = createTextElement(
    "span",
    "repository-language",
    repository.language || "Linguagem não identificada",
  );

  const stars = createTextElement(
    "span",
    "repository-stars",
    `${formatStarCount(repository.stargazers_count)} estrelas`,
  );

  details.append(language, stars);

  const link = document.createElement("a");
  link.className = "repository-link";
  link.href = repository.html_url || "#";
  link.textContent = "Ver no GitHub";
  link.target = "_blank";
  link.rel = "noopener noreferrer";

  card.append(author, name, description, details, link);
  return card;
}

function setStatus(message, state = "") {
  statusContainer.textContent = message;
  statusContainer.className = state ? `status ${state}` : "status";
}

function clearResults() {
  resultsContainer.replaceChildren();
}

async function searchRepositories(query) {
  clearResults();
  setStatus("Carregando repositórios...", "loading");

  const url = new URL(GITHUB_SEARCH_URL);
  url.searchParams.set("q", query);
  url.searchParams.set("sort", "stars");
  url.searchParams.set("per_page", "10");

  try {
    const response = await fetch(url.toString());

    if (!response.ok) {
      throw new Error("GitHub API request failed");
    }

    const data = await response.json();
    const repositories = Array.isArray(data.items) ? data.items : [];

    if (repositories.length === 0) {
      setStatus("Nenhum repositório encontrado.", "empty");
      return;
    }

    setStatus("", "");

    repositories
      .slice()
      .sort((first, second) => (second.stargazers_count || 0) - (first.stargazers_count || 0))
      .slice(0, 10)
      .forEach((repository) => {
        resultsContainer.append(createRepositoryCard(repository));
      });
  } catch (error) {
    setStatus("Não foi possível realizar a pesquisa. Tente novamente.", "error");
  }
}

searchInput.addEventListener("keydown", (event) => {
  if (event.key !== "Enter") {
    return;
  }

  event.preventDefault();
  const query = searchInput.value.trim();

  if (!query) {
    clearResults();
    setStatus("Informe uma palavra-chave para pesquisar.", "empty");
    return;
  }

  searchRepositories(query);
});