const islands = [
  { name: "Santa Maria", center: [36.97, -25.1], municipalities: [{ name: "Vila do Porto", parishes: ["Almagreira", "Santa Bárbara", "Santo Espírito", "São Pedro", "Vila do Porto"] }] },
  {
    name: "São Miguel",
    center: [37.7804, -25.497],
    municipalities: [
      { name: "Lagoa", parishes: ["Vila de Água de Pau", "Cabouco", "Rosário", "Ribeira Chã", "Santa Cruz"] },
      { name: "Nordeste", parishes: ["Achada", "Achadinha", "Algarvia", "Lomba da Fazenda", "Nordeste", "Salga", "Santana", "Santo António de Nordestinho", "São Pedro de Nordestinho"] },
      { name: "Ponta Delgada", parishes: ["Ajuda da Bretanha", "Arrifes", "Candelária", "Vila das Capelas", "Covoada", "Fajã de Baixo", "Fajã de Cima", "Fenais da Luz", "Feteiras", "Ginetes", "Livramento", "Mosteiros", "Pilar da Bretanha", "Relva", "Remédios", "Santa Bárbara", "Santa Clara (Ponta Delgada)", "Santo António", "São José (Ponta Delgada)", "São Pedro (Ponta Delgada)", "São Roque", "São Sebastião (Ponta Delgada)", "São Vicente Ferreira", "Sete Cidades"] },
      { name: "Povoação", parishes: ["Água Retorta", "Faial da Terra", "Furnas", "Remédios", "Povoação", "Ribeira Quente"] },
      { name: "Ribeira Grande", parishes: ["Calhetas", "Conceição (Ribeira Grande)", "Fenais da Ajuda", "Lomba da Maia", "Lomba de São Pedro", "Maia", "Matriz (Ribeira Grande)", "Pico da Pedra", "Porto Formoso", "Vila de Rabo de Peixe", "Ribeira Seca", "Ribeirinha", "Santa Bárbara", "São Brás"] },
      { name: "Vila Franca do Campo", parishes: ["Água de Alto", "Ponta Garça", "Ribeira das Tainhas", "Ribeira Seca", "São Miguel (Vila Franca do Campo)", "São Pedro (Vila Franca do Campo)"] }
    ]
  },
  {
    name: "Terceira",
    center: [38.705, -27.22],
    municipalities: [
      { name: "Angra do Heroísmo", parishes: ["Altares", "Cinco Ribeiras", "Doze Ribeiras", "Feteira", "Conceição (Angra do Heroísmo)", "Porto Judeu", "Posto Santo", "Raminho", "Ribeirinha", "Santa Bárbara", "Santa Luzia (Angra do Heroísmo)", "São Bartolomeu dos Regatos", "São Bento (Angra do Heroísmo)", "São Mateus da Calheta", "São Pedro (Angra do Heroísmo)", "Sé (Angra do Heroísmo)", "Serreta", "Terra Chã", "Vila de São Sebastião"] },
      { name: "Praia da Vitória", parishes: ["Agualva", "Biscoitos", "Cabo da Praia", "Fonte do Bastardo", "Fontinhas", "Vila das Lajes", "Porto Martins", "Santa Cruz (Praia da Vitória)", "Quatro Ribeiras", "São Brás", "Vila Nova"] }
    ]
  },
  { name: "Graciosa", center: [39.05, -28.01], municipalities: [{ name: "Santa Cruz da Graciosa", parishes: ["Guadalupe", "Luz", "São Mateus", "Santa Cruz da Graciosa"] }] },
  {
    name: "São Jorge",
    center: [38.64, -28.03],
    municipalities: [
      { name: "Calheta de São Jorge", parishes: ["Calheta", "Norte Pequeno", "Ribeira Seca", "Santo Antão", "Vila do Topo"] },
      { name: "Velas", parishes: ["Manadas", "Norte Grande", "Rosais", "Santo Amaro", "Urzelina", "Velas"] }
    ]
  },
  {
    name: "Pico",
    center: [38.47, -28.3],
    municipalities: [
      { name: "Lajes do Pico", parishes: ["Calheta de Nesquim", "Lajes do Pico", "Piedade", "Ribeiras", "Ribeirinha", "São João"] },
      { name: "Madalena", parishes: ["Bandeiras", "Candelária", "Criação Velha", "Madalena", "São Caetano", "São Mateus"] },
      { name: "São Roque do Pico", parishes: ["Prainha", "Santa Luzia", "Santo Amaro", "Santo António", "São Roque do Pico"] }
    ]
  },
  { name: "Faial", center: [38.58, -28.7], municipalities: [{ name: "Horta", parishes: ["Angústias (Horta)", "Capelo", "Castelo Branco", "Cedros", "Conceição (Horta)", "Feteira", "Flamengos", "Matriz (Horta)", "Pedro Miguel", "Praia do Almoxarife", "Praia do Norte", "Ribeirinha", "Salão"] }] },
  {
    name: "Flores",
    center: [39.46, -31.21],
    municipalities: [
      { name: "Lajes das Flores", parishes: ["Fajã Grande", "Fajãzinha", "Fazenda", "Lajedo", "Lajes das Flores", "Lomba", "Mosteiro"] },
      { name: "Santa Cruz das Flores", parishes: ["Caveira", "Cedros", "Ponta Delgada", "Santa Cruz"] }
    ]
  },
  { name: "Corvo", center: [39.7, -31.11], municipalities: [{ name: "Vila do Corvo", parishes: ["Sem freguesia"] }] }
];

const pointTypes = [
  "Clubes desportivos", "Piscinas municipais", "Piscinas privadas", "Trilhos", "Ciclovias", "Ginásios",
  "Campos de futebol", "Pavilhões desportivos", "Polidesportivos", "Zonas municipais de aulas de grupo",
  "Parques de atividade física ao ar livre", "Zonas de caminhada", "Zonas de corrida", "Espaços de dança",
  "Espaços de zumba", "CrossFit", "Musculação", "Artes marciais", "Yoga/Pilates", "Atletismo", "Ciclismo",
  "Natação", "Atividades sénior", "Atividades adaptadas/inclusivas", "Outros"
];

const activities = [
  "Aikido", "Andebol", "Apneia", "Aquafitness", "Artes marciais", "Atletismo", "Atividade física adaptada",
  "Atividade física sénior", "Aulas de grupo", "Badminton", "Basquetebol", "Bilhar", "Boccia", "Bodyboard",
  "Boxe", "BTT", "Caminhada", "Canoagem", "Capoeira", "Cardiofitness", "Ciclismo", "Corrida", "CrossFit",
  "Dança", "Desporto escolar", "Escalada", "Equitação", "Fitness", "Floorball", "Futebol", "Futebol de praia",
  "Futsal", "Golfe", "Ginástica", "Ginástica acrobática", "Ginástica de manutenção", "Ginástica localizada",
  "Halterofilismo", "Hidroginástica", "Hóquei em patins", "Judo", "Karaté", "Kickboxing", "Marcha",
  "Mergulho", "Motociclismo", "Muay Thai", "Musculação", "Natação", "Orientação", "Padel", "Parapente",
  "Patinagem", "Pesca desportiva", "Pickleball", "Pilates", "Remo", "Rugby", "Skate", "Squash",
  "Stand up paddle", "Surf", "Taekwondo", "Tai chi", "Ténis", "Ténis de mesa", "Tiro com arco",
  "Trail running", "Triatlo", "Trilhos", "Vela", "Voleibol", "Voleibol de praia", "Windsurf", "Yoga",
  "Zumba", "Outros"
];

const ageGroups = [
  "Crianças 0-5 anos", "Crianças 6-12 anos", "Adolescentes 13-17 anos", "Adultos 18-64 anos",
  "Pessoas idosas >=65 anos", "Pessoas com deficiência ou mobilidade reduzida", "Grávidas", "Pessoas com doença crónica"
];

const reportReasons = [
  "Ponto inexistente",
  "Localização incorreta",
  "Contactos incorretos",
  "Atividade já não existe",
  "Horário incorreto",
  "Desconto não aplicado",
  "Informação de acessibilidade incorreta",
  "Dados desatualizados",
  "Outro"
];

const discountPercentages = ["Sem desconto", "5%", "10%", "15%", "20%", "25%", "30%"];

const seedPoints = [
  {
    id: "p1",
    name: "Complexo Desportivo das Laranjeiras",
    type: "Pavilhões desportivos",
    island: "São Miguel",
    municipality: "Ponta Delgada",
    parish: "São Pedro (Ponta Delgada)",
    address: "Ponta Delgada",
    latitude: 37.7488,
    longitude: -25.6688,
    responsible_entity: "Entidade pública regional",
    contact_person: "Serviços administrativos",
    phone: "+351 296 000 000",
    email: "contacto@exemplo.pt",
    website: "https://www.azores.gov.pt",
    activities: ["Futsal", "Ginástica", "Aulas de grupo", "Desporto escolar"],
    age_groups: ["Crianças 6-12 anos", "Adolescentes 13-17 anos", "Adultos 18-64 anos"],
    description: "Equipamento desportivo coberto para treinos, competições e atividades organizadas.",
    opening_hours: "Consultar entidade responsável",
    discounts: "Consultar eventuais descontos junto da entidade responsável.",
    discount_percent: "10%",
    accessibility_info: "Entrada acessível e instalações adaptadas",
    status: "ativo",
    cost: "misto",
    environment: "indoor",
    last_confirmed_at: "2025-05-20",
    created_at: "2025-01-10",
    updated_at: "2025-05-20"
  },
  {
    id: "p2",
    name: "Piscinas Municipais da Ribeira Grande",
    type: "Piscinas municipais",
    island: "São Miguel",
    municipality: "Ribeira Grande",
    parish: "Matriz (Ribeira Grande)",
    address: "Ribeira Grande",
    latitude: 37.8221,
    longitude: -25.5216,
    responsible_entity: "Município da Ribeira Grande",
    contact_person: "Receção",
    phone: "+351 296 000 001",
    email: "piscinas@exemplo.pt",
    website: "https://www.cm-ribeiragrande.pt",
    activities: ["Natação", "Atividade física sénior", "Atividade física adaptada"],
    age_groups: ["Crianças 6-12 anos", "Adultos 18-64 anos", "Pessoas idosas >=65 anos", "Pessoas com deficiência ou mobilidade reduzida"],
    description: "Piscina municipal com aulas orientadas e horários de utilização livre.",
    opening_hours: "Segunda a sábado",
    discounts: "Condições especiais para seniores e programas municipais, sujeitas a confirmação.",
    discount_percent: "15%",
    accessibility_info: "Apoio para mobilidade reduzida",
    status: "ativo",
    cost: "pago",
    environment: "indoor",
    last_confirmed_at: "2024-06-12",
    created_at: "2024-01-08",
    updated_at: "2024-06-12"
  },
  {
    id: "p3",
    name: "Trilho Rocha do Chambre",
    type: "Trilhos",
    island: "Terceira",
    municipality: "Praia da Vitória",
    parish: "Biscoitos",
    address: "Zona interior da Terceira",
    latitude: 38.7461,
    longitude: -27.234,
    responsible_entity: "Entidade gestora de trilhos",
    contact_person: "Informação turística",
    phone: "+351 295 000 000",
    email: "trilhos@exemplo.pt",
    website: "https://trails.visitazores.com",
    activities: ["Caminhada", "Trilhos"],
    age_groups: ["Adolescentes 13-17 anos", "Adultos 18-64 anos"],
    description: "Percurso pedestre de natureza, adequado a utilizadores com preparação física moderada.",
    opening_hours: "Livre, condicionado por meteorologia",
    discounts: "Acesso gratuito.",
    discount_percent: "Sem desconto",
    accessibility_info: "Não adaptado a mobilidade reduzida",
    status: "ativo",
    cost: "gratuito",
    environment: "outdoor",
    last_confirmed_at: "2025-03-02",
    created_at: "2024-03-10",
    updated_at: "2025-03-02"
  },
  {
    id: "p4",
    name: "Parque Urbano da Alagoa",
    type: "Parques de atividade física ao ar livre",
    island: "Faial",
    municipality: "Horta",
    parish: "Conceição (Horta)",
    address: "Horta",
    latitude: 38.5361,
    longitude: -28.6298,
    responsible_entity: "Município da Horta",
    contact_person: "Serviço de desporto",
    phone: "+351 292 000 000",
    email: "desporto@exemplo.pt",
    website: "https://www.cmhorta.pt",
    activities: ["Caminhada", "Corrida", "Ginástica"],
    age_groups: ["Crianças 6-12 anos", "Adultos 18-64 anos", "Pessoas idosas >=65 anos"],
    description: "Zona verde com condições para caminhada, corrida leve e exercícios ao ar livre.",
    opening_hours: "Acesso livre",
    discounts: "Acesso gratuito.",
    discount_percent: "Sem desconto",
    accessibility_info: "Percursos planos em parte do espaço",
    status: "ativo",
    cost: "gratuito",
    environment: "outdoor",
    last_confirmed_at: "2024-05-18",
    created_at: "2024-02-15",
    updated_at: "2024-05-18"
  },
  {
    id: "p5",
    name: "Campo Municipal da Madalena",
    type: "Campos de futebol",
    island: "Pico",
    municipality: "Madalena",
    parish: "Madalena",
    address: "Madalena do Pico",
    latitude: 38.5352,
    longitude: -28.5297,
    responsible_entity: "Município da Madalena",
    contact_person: "Serviço municipal",
    phone: "+351 292 000 001",
    email: "geral@exemplo.pt",
    website: "https://www.cm-madalena.pt",
    activities: ["Futebol", "Atletismo", "Desporto escolar"],
    age_groups: ["Crianças 6-12 anos", "Adolescentes 13-17 anos", "Adultos 18-64 anos"],
    description: "Campo vocacionado para treino, competição e atividades escolares.",
    opening_hours: "Por marcação",
    discounts: "Consultar condições para clubes, escolas e associações locais.",
    discount_percent: "10%",
    accessibility_info: "Bancadas com acesso condicionado",
    status: "ativo",
    cost: "misto",
    environment: "outdoor",
    last_confirmed_at: "2023-12-01",
    created_at: "2023-12-01",
    updated_at: "2023-12-01"
  },
  {
    id: "p6",
    name: "Ginásio Municipal de Velas",
    type: "Ginásios",
    island: "São Jorge",
    municipality: "Velas",
    parish: "Velas",
    address: "Velas",
    latitude: 38.6817,
    longitude: -28.2072,
    responsible_entity: "Município de Velas",
    contact_person: "Coordenação de atividades",
    phone: "+351 295 000 001",
    email: "atividadefisica@exemplo.pt",
    website: "",
    activities: ["Musculação", "Aulas de grupo", "Atividade física sénior"],
    age_groups: ["Adultos 18-64 anos", "Pessoas idosas >=65 anos"],
    description: "Sala de exercício e aulas orientadas, com programação municipal.",
    opening_hours: "Dias úteis",
    discounts: "Consultar mensalidades, programas municipais e descontos aplicáveis.",
    discount_percent: "20%",
    accessibility_info: "Acesso térreo",
    status: "ativo",
    cost: "pago",
    environment: "indoor",
    last_confirmed_at: "2025-01-18",
    created_at: "2024-09-20",
    updated_at: "2025-01-18"
  }
];

const state = {
  level: "archipelago",
  selectedIsland: "",
  selectedMunicipality: "",
  selectedParish: "",
  selectedPointId: "",
  filters: {},
  adminAuthenticated: false,
  adminTab: "points",
  layers: []
};

const storageKeys = {
  points: "azores_activity_points",
  suggestions: "azores_activity_suggestions",
  reports: "azores_activity_reports",
  outbox: "azores_activity_email_outbox"
};

const colors = {
  "Trilhos": "#2f8f67",
  "Piscinas municipais": "#0b6f9e",
  "Piscinas privadas": "#0b6f9e",
  "Ginásios": "#7b4bb3",
  "Campos de futebol": "#377a42",
  "Pavilhões desportivos": "#c26a2c",
  "Parques de atividade física ao ar livre": "#16846f",
  default: "#064b6e"
};

function init() {
  ensureStorage();
  bindNavigation();
  populateFilterOptions();
  bindFilters();
  bindModals();
  bindForms();
  bindAdmin();
  renderRoute();
  renderMap();
  renderList();
}

function ensureStorage() {
  if (!localStorage.getItem(storageKeys.points)) {
    localStorage.setItem(storageKeys.points, JSON.stringify(seedPoints));
  }
  migrateStoredPoints();
  for (const key of [storageKeys.suggestions, storageKeys.reports, storageKeys.outbox]) {
    if (!localStorage.getItem(key)) localStorage.setItem(key, JSON.stringify([]));
  }
}

function migrateStoredPoints() {
  const points = getItems(storageKeys.points);
  const replacements = {
    "Ponta Delgada|São Pedro": "São Pedro (Ponta Delgada)",
    "Ribeira Grande|Matriz": "Matriz (Ribeira Grande)",
    "Horta|Conceição": "Conceição (Horta)",
    "São Jorge|Calheta": "Calheta de São Jorge",
    "Corvo|Corvo": "Vila do Corvo"
  };
  let changed = false;
  points.forEach((point) => {
    const parishKey = `${point.municipality}|${point.parish}`;
    if (replacements[parishKey]) {
      point.parish = replacements[parishKey];
      changed = true;
    }
    const municipalityKey = `${point.island}|${point.municipality}`;
    if (replacements[municipalityKey]) {
      point.municipality = replacements[municipalityKey];
      changed = true;
    }
    if (!("discounts" in point)) {
      point.discounts = "";
      changed = true;
    }
    if (!("discount_percent" in point)) {
      point.discount_percent = "Sem desconto";
      changed = true;
    }
    if (!("image_url" in point)) {
      point.image_url = "";
      changed = true;
    }
  });
  if (changed) setItems(storageKeys.points, points);
}

function getItems(key) {
  return JSON.parse(localStorage.getItem(key) || "[]");
}

function setItems(key, items) {
  localStorage.setItem(key, JSON.stringify(items));
}

function getPoints() {
  return getItems(storageKeys.points);
}

function bindNavigation() {
  window.addEventListener("hashchange", renderRoute);
  document.querySelectorAll("[data-route]").forEach((link) => {
    link.addEventListener("click", () => {
      document.querySelectorAll("[data-route]").forEach((item) => item.classList.remove("active"));
      link.classList.add("active");
    });
  });
  document.getElementById("back-level").addEventListener("click", goBackLevel);
  document.getElementById("toggle-list").addEventListener("click", () => {
    document.querySelector(".list-section").classList.toggle("collapsed");
  });
}

function renderRoute() {
  const isAdmin = window.location.hash === "#admin";
  document.getElementById("public-view").classList.toggle("active-view", !isAdmin);
  document.getElementById("admin-view").classList.toggle("active-view", isAdmin);
  document.querySelectorAll("[data-route]").forEach((link) => {
    link.classList.toggle("active", link.dataset.route === (isAdmin ? "admin" : "public"));
  });
  if (isAdmin) renderAdmin();
}

function populateFilterOptions() {
  setOptions("filter-island", islands.map((island) => island.name));
  setOptions("filter-type", pointTypes);
  setOptions("filter-activity", activities);
  setOptions("filter-age", ageGroups);
  document.querySelectorAll('select[name="proposed_type"]').forEach((select) => setOptions(select, pointTypes, false));
  document.querySelectorAll('select[name="island"]').forEach((select) => {
    if (!select.id) setOptions(select, islands.map((island) => island.name), false);
  });
  document.querySelectorAll('select[name="municipality"]').forEach((select) => {
    if (!select.id) setOptions(select, getMunicipalities(), false);
  });
  document.querySelectorAll('select[name="parish"]').forEach((select) => {
    if (!select.id) setOptions(select, getParishes(), false);
  });
  document.getElementById("suggestion-activities").innerHTML = checkboxGroupHtml("activities", activities);
  document.getElementById("suggestion-age-groups").innerHTML = checkboxGroupHtml("age_groups", ageGroups);
  setOptions(document.querySelector('#suggestion-form select[name="discount_percent"]'), discountPercentages, false);
  setOptions(document.querySelector('#report-form select[name="report_reason"]'), reportReasons, false);
  populateTimeSelects(document);
  updateGeoFilterOptions();
  bindDependentGeoSelects(document.getElementById("suggestion-form"));
}

function setOptions(selectOrId, options, includeEmpty = true) {
  const select = typeof selectOrId === "string" ? document.getElementById(selectOrId) : selectOrId;
  const first = includeEmpty ? select.querySelector("option")?.outerHTML || '<option value="">Todos</option>' : "";
  select.innerHTML = first + options.map((option) => `<option value="${escapeHtml(option)}">${escapeHtml(option)}</option>`).join("");
}

function bindFilters() {
  document.getElementById("filters-form").addEventListener("change", () => {
    state.filters = readFilters();
    state.selectedIsland = state.filters.island || state.selectedIsland;
    updateGeoFilterOptions();
    state.filters = readFilters();
    syncLevelWithFilters();
    renderMap();
    renderList();
  });
  document.getElementById("clear-filters").addEventListener("click", () => {
    document.getElementById("filters-form").reset();
    state.filters = {};
    state.level = "archipelago";
    state.selectedIsland = "";
    state.selectedMunicipality = "";
    state.selectedParish = "";
    document.getElementById("details-panel").hidden = true;
    updateGeoFilterOptions();
    renderMap();
    renderList();
  });
}

function readFilters() {
  return {
    island: document.getElementById("filter-island").value,
    municipality: document.getElementById("filter-municipality").value,
    parish: document.getElementById("filter-parish").value,
    type: document.getElementById("filter-type").value,
    activity: document.getElementById("filter-activity").value,
    age: document.getElementById("filter-age").value,
    accessible: document.getElementById("filter-accessible").checked,
    free: document.getElementById("filter-free").checked
  };
}

function updateGeoFilterOptions() {
  const selectedIsland = document.getElementById("filter-island").value;
  const municipalities = getMunicipalities(selectedIsland);
  setOptions("filter-municipality", municipalities);
  document.getElementById("filter-municipality").value = state.filters.municipality || "";
  const selectedMunicipality = document.getElementById("filter-municipality").value;
  const parishes = getParishes(selectedIsland, selectedMunicipality);
  setOptions("filter-parish", parishes, true);
  document.getElementById("filter-parish").value = state.filters.parish || "";
}

function syncLevelWithFilters() {
  if (state.filters.parish) {
    state.level = "parish";
    state.selectedParish = state.filters.parish;
    state.selectedMunicipality = state.filters.municipality;
    state.selectedIsland = state.filters.island || findIslandByMunicipality(state.filters.municipality)?.name || "";
  } else if (state.filters.municipality) {
    state.level = "municipality";
    state.selectedMunicipality = state.filters.municipality;
    state.selectedIsland = state.filters.island || findIslandByMunicipality(state.filters.municipality)?.name || "";
  } else if (state.filters.island) {
    state.level = "island";
    state.selectedIsland = state.filters.island;
  }
}

function clearLayers() {
  state.layers = [];
}

function renderMap() {
  const title = document.getElementById("map-level-title");
  const subtitle = document.getElementById("map-level-subtitle");
  const back = document.getElementById("back-level");
  const browser = document.getElementById("geo-browser");
  back.disabled = state.level === "archipelago";
  back.style.opacity = back.disabled ? "0.45" : "1";
  document.getElementById("details-panel").hidden = true;

  if (state.level === "archipelago") {
    title.textContent = "Açores";
    subtitle.textContent = "Seleciona uma ilha para consultar concelhos, freguesias e pontos ativos.";
    browser.innerHTML = `
      <div class="geo-grid">
        ${islands.map((island) => geoCard({
          label: island.name,
          meta: `${countMunicipalities(island)} concelho${countMunicipalities(island) === 1 ? "" : "s"} · ${countParishes(island)} freguesia${countParishes(island) === 1 ? "" : "s"}`,
          count: countActivePoints({ island: island.name }),
          action: "island"
        })).join("")}
      </div>
    `;
    bindGeoCards();
    return;
  }

  if (state.level === "island") {
    const island = islands.find((item) => item.name === state.selectedIsland);
    title.textContent = island.name;
    subtitle.textContent = "Seleciona um concelho para ver as freguesias.";
    browser.innerHTML = `
      <div class="geo-grid">
        ${island.municipalities.map((municipality) => geoCard({
          label: municipality.name,
          meta: `${municipality.parishes.length} freguesia${municipality.parishes.length === 1 ? "" : "s"}`,
          count: countActivePoints({ island: island.name, municipality: municipality.name }),
          action: "municipality"
        })).join("")}
      </div>
    `;
    bindGeoCards();
    return;
  }

  if (state.level === "municipality") {
    const municipality = findMunicipality(state.selectedIsland, state.selectedMunicipality);
    title.textContent = state.selectedMunicipality;
    subtitle.textContent = "Seleciona uma freguesia para ver os pontos registados.";
    browser.innerHTML = `
      <div class="geo-grid">
        ${(municipality?.parishes || []).map((parish) => geoCard({
          label: parish,
          meta: state.selectedIsland,
          count: countActivePoints({ island: state.selectedIsland, municipality: state.selectedMunicipality, parish }),
          action: "parish"
        })).join("")}
      </div>
    `;
    bindGeoCards();
    return;
  }

  title.textContent = state.selectedParish;
  subtitle.textContent = "Pontos de atividade física registados nesta freguesia.";
  const points = getFilteredPoints().filter((point) => point.parish === state.selectedParish);
  browser.innerHTML = `
    <div class="results-header">
      <strong>${points.length} ponto${points.length === 1 ? "" : "s"} visível${points.length === 1 ? "" : "s"}</strong>
      <span>${escapeHtml(state.selectedIsland)} · ${escapeHtml(state.selectedMunicipality)}</span>
    </div>
    <div class="geo-results">
      ${points.length ? points.map((point) => pointResultCard(point)).join("") : '<p class="muted">Não há pontos ativos para esta freguesia com os filtros atuais.</p>'}
    </div>
  `;
  bindPointButtons();
}

function getFilteredPoints(publicOnly = true) {
  const filters = state.filters;
  return getPoints().filter((point) => {
    if (publicOnly && !["ativo", "denunciado", "em revisão"].includes(point.status)) return false;
    if (filters.island && point.island !== filters.island) return false;
    if (filters.municipality && point.municipality !== filters.municipality) return false;
    if (filters.parish && point.parish !== filters.parish) return false;
    if (filters.type && point.type !== filters.type) return false;
    if (filters.activity && !point.activities.includes(filters.activity)) return false;
    if (filters.age && !point.age_groups.includes(filters.age)) return false;
    if (filters.accessible && !point.accessibility_info.toLowerCase().includes("acess")) return false;
    if (filters.free && point.cost !== "gratuito") return false;
    if (state.level === "island" && state.selectedIsland && point.island !== state.selectedIsland) return false;
    if (state.level === "municipality" && state.selectedMunicipality && point.municipality !== state.selectedMunicipality) return false;
    if (state.level === "parish" && state.selectedParish && point.parish !== state.selectedParish) return false;
    return true;
  });
}

function renderList() {
  const points = getFilteredPoints();
  document.getElementById("visible-count").textContent = points.length;
  document.getElementById("points-list").innerHTML = points.length
    ? points.map((point) => `
      <article class="point-card">
        <button type="button" data-point-id="${point.id}">
          <strong>${escapeHtml(point.name)}</strong>
          <span>${escapeHtml(point.type)} · ${escapeHtml(point.island)}, ${escapeHtml(point.municipality)}</span>
          <span>${escapeHtml(shortSummary(point.description))}</span>
          <span>Idades: ${escapeHtml(formatAgeGroups(point))}</span>
          <span>Horário: ${escapeHtml(formatOpeningHours(point))}</span>
          ${point.phone ? `<span>Telefone: ${escapeHtml(point.phone)}</span>` : ""}
          <span>Desconto por utilizar a app: ${escapeHtml(formatDiscountPercent(point))}</span>
          <span>Condições: ${escapeHtml(formatDiscounts(point))}</span>
        </button>
      </article>
    `).join("")
    : '<p class="muted">Não há pontos ativos para os filtros selecionados.</p>';
  bindPointButtons();
}

function bindPointButtons() {
  document.querySelectorAll("[data-point-id]").forEach((button) => {
    button.addEventListener("click", () => showPointDetails(button.dataset.pointId));
  });
}

function bindGeoCards() {
  document.querySelectorAll("[data-geo-action]").forEach((button) => {
    button.addEventListener("click", () => {
      if (button.dataset.geoAction === "island") selectIsland(button.dataset.geoLabel);
      if (button.dataset.geoAction === "municipality") selectMunicipality(button.dataset.geoLabel);
      if (button.dataset.geoAction === "parish") selectParish(button.dataset.geoLabel);
    });
  });
}

function geoCard({ label, meta, count, action }) {
  return `
    <button class="geo-card" type="button" data-geo-action="${action}" data-geo-label="${escapeHtml(label)}">
      <span class="geo-card-visual" style="background-image:${geoImage(label, action)}"></span>
      <span class="geo-card-body">
        <span class="geo-card-title">${escapeHtml(label)}</span>
        <span class="geo-card-meta">${escapeHtml(meta)}</span>
        <strong>${count}</strong>
        <span>ponto${count === 1 ? "" : "s"} ativo${count === 1 ? "" : "s"}</span>
      </span>
    </button>
  `;
}

function pointResultCard(point) {
  return `
    <article class="result-card">
      <button type="button" data-point-id="${point.id}">
        <span class="result-photo" style="background-image:${pointImage(point)}"></span>
        <span class="result-icon" style="background:${colors[point.type] || colors.default}">${categorySymbol(point.type)}</span>
        <span>
          <strong>${escapeHtml(point.name)}</strong>
          <small>${escapeHtml(point.type)} · ${escapeHtml(point.address)}</small>
          <small>${escapeHtml(shortSummary(point.description))}</small>
          <small><strong>Idades:</strong> ${escapeHtml(formatAgeGroups(point))}</small>
          <small><strong>Horário:</strong> ${escapeHtml(formatOpeningHours(point))}</small>
          ${point.phone ? `<small><strong>Telefone:</strong> ${escapeHtml(point.phone)}</small>` : ""}
          <small><strong>Desconto por utilizar a app:</strong> ${escapeHtml(formatDiscountPercent(point))}</small>
          <small><strong>Condições:</strong> ${escapeHtml(formatDiscounts(point))}</small>
        </span>
      </button>
    </article>
  `;
}

function showPointDetails(pointId) {
  const point = getPoints().find((item) => item.id === pointId);
  if (!point) return;
  state.selectedPointId = pointId;
  const panel = document.getElementById("details-panel");
  panel.hidden = false;
  panel.innerHTML = `
    <div class="detail-photo" style="background-image:${pointImage(point)}"></div>
    <div class="modal-header">
      <h2>${escapeHtml(point.name)}</h2>
      <button type="button" class="icon-button" aria-label="Fechar painel">×</button>
    </div>
    <p class="muted">${escapeHtml(point.type)} · ${escapeHtml(point.island)}, ${escapeHtml(point.municipality)}, ${escapeHtml(point.parish)}</p>
    <div class="tag-list">${point.activities.map((activity) => `<span class="tag">${escapeHtml(activity)}</span>`).join("")}</div>
    <p>${escapeHtml(point.description)}</p>
    <div class="detail-grid">
      <div><small>Morada</small>${escapeHtml(point.address)}</div>
      <div><small>Horário</small>${escapeHtml(formatOpeningHours(point))}</div>
      <div><small>Contacto</small>${escapeHtml(point.phone || "Não indicado")}</div>
      <div><small>Acessibilidade</small>${escapeHtml(point.accessibility_info || "A confirmar")}</div>
      <div><small>Desconto por utilizar a app</small>${escapeHtml(formatDiscountPercent(point))}</div>
      <div><small>Condições de desconto</small>${escapeHtml(point.discounts || "Não indicado")}</div>
    </div>
    <p><strong>Faixas etárias:</strong> ${point.age_groups.map(escapeHtml).join(", ")}</p>
    <div class="action-row">
      <a class="primary-button directions-link" href="https://www.google.com/maps/dir/?api=1&destination=${point.latitude},${point.longitude}" target="_blank" rel="noreferrer">Como chegar</a>
      ${hasDiscount(point) ? `<button class="secondary-button" type="button" data-discount-voucher="${point.id}">PDF de desconto</button>` : ""}
      <button class="icon-button report-button" type="button" data-report-point="${point.id}" title="Denunciar informação incorreta" aria-label="Denunciar informação incorreta">!</button>
    </div>
  `;
  panel.querySelector(".icon-button").addEventListener("click", () => {
    panel.hidden = true;
  });
  panel.querySelector("[data-report-point]").addEventListener("click", () => openReportModal(point.id));
  panel.querySelector("[data-discount-voucher]")?.addEventListener("click", () => openDiscountVoucher(point.id));
  panel.scrollIntoView({ behavior: "smooth", block: "center" });
}

function bindModals() {
  document.querySelectorAll("[data-open-modal]").forEach((button) => {
    button.addEventListener("click", () => document.getElementById(button.dataset.openModal).showModal());
  });
  document.querySelectorAll("[data-close-modal]").forEach((button) => {
    button.addEventListener("click", () => button.closest("dialog").close());
  });
}

function bindForms() {
  document.getElementById("suggestion-form").addEventListener("submit", async (event) => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget).entries());
    const selectedActivities = getCheckedValues(event.currentTarget, "activities");
    const selectedAgeGroups = getCheckedValues(event.currentTarget, "age_groups");
    if (!selectedActivities.length || !selectedAgeGroups.length) {
      toast("Seleciona pelo menos uma atividade e uma faixa etária.");
      return;
    }
    const suggestions = getItems(storageKeys.suggestions);
    const imageFile = event.currentTarget.querySelector('input[name="attachment"]')?.files?.[0];
    const imageUrl = imageFile?.type?.startsWith("image/") ? await readFileAsDataUrl(imageFile) : "";
    const suggestion = {
      id: crypto.randomUUID(),
      submitted_by_name: "",
      submitted_by_email: data.email || "",
      proposed_name: data.proposed_name,
      proposed_type: data.proposed_type,
      island: data.island,
      municipality: data.municipality,
      parish: data.parish,
      address: data.address,
      latitude: data.latitude ? Number(data.latitude) : null,
      longitude: data.longitude ? Number(data.longitude) : null,
      responsible_entity: data.responsible_entity,
      contact_person: data.contact_person,
      phone: data.phone,
      email: data.email,
      website: data.website,
      activities: selectedActivities,
      age_groups: selectedAgeGroups,
      description: data.description,
      opening_hours: buildOpeningHours(data),
      opening_weekdays_open: data.opening_weekdays_open,
      opening_weekdays_close: data.opening_weekdays_close,
      opening_saturday_open: data.opening_saturday_open,
      opening_saturday_close: data.opening_saturday_close,
      opening_sunday_open: data.opening_sunday_open,
      opening_sunday_close: data.opening_sunday_close,
      lunch_closure_start: data.lunch_closure_start,
      lunch_closure_end: data.lunch_closure_end,
      dinner_closure_start: data.dinner_closure_start,
      dinner_closure_end: data.dinner_closure_end,
      discounts: data.discounts,
      discount_percent: data.discount_percent,
      attachment_url: imageFile?.name || "",
      image_url: imageUrl,
      status: "pendente",
      admin_notes: "",
      created_at: new Date().toISOString(),
      reviewed_at: ""
    };
    suggestions.push(suggestion);
    setItems(storageKeys.suggestions, suggestions);
    addEmail("Nova sugestão de ponto", `Foi submetido o ponto ${suggestion.proposed_name}.`);
    if (suggestion.submitted_by_email) addEmail("Sugestão recebida", `A sugestão ${suggestion.proposed_name} foi recebida.`);
    event.currentTarget.reset();
    document.getElementById("suggestion-modal").close();
    toast("Sugestão submetida. Ficará pendente até validação do gestor.");
    renderAdmin();
  });

  document.getElementById("report-form").addEventListener("submit", (event) => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget).entries());
    const reports = getItems(storageKeys.reports);
    const report = {
      id: crypto.randomUUID(),
      point_id: data.point_id,
      report_reason: data.report_reason,
      report_description: data.report_description,
      reporter_name: data.reporter_name,
      reporter_email: data.reporter_email,
      attachment_url: data.attachment?.name || "",
      status: "por resolver",
      admin_notes: "",
      created_at: new Date().toISOString(),
      resolved_at: ""
    };
    reports.push(report);
    setItems(storageKeys.reports, reports);
    markPoint(data.point_id, { status: "denunciado" }, false);
    addEmail("Nova denúncia", `Foi recebida uma denúncia: ${report.report_reason}.`);
    event.currentTarget.reset();
    document.getElementById("report-modal").close();
    toast("Denúncia enviada. O ponto fica em revisão interna e não desaparece automaticamente.");
    renderMap();
    renderList();
    renderAdmin();
  });

  document.getElementById("edit-point-form").addEventListener("submit", (event) => {
    event.preventDefault();
    if (!getCheckedValues(event.currentTarget, "activities").length || !getCheckedValues(event.currentTarget, "age_groups").length) {
      toast("Seleciona pelo menos uma atividade e uma faixa etária.");
      return;
    }
    const data = Object.fromEntries(new FormData(event.currentTarget).entries());
    updatePointFromForm(data);
    document.getElementById("edit-point-modal").close();
    toast("Ponto atualizado.");
    renderMap();
    renderList();
    renderAdmin();
  });

  document.getElementById("edit-suggestion-form").addEventListener("submit", (event) => {
    event.preventDefault();
    if (!getCheckedValues(event.currentTarget, "activities").length || !getCheckedValues(event.currentTarget, "age_groups").length) {
      toast("Seleciona pelo menos uma atividade e uma faixa etária.");
      return;
    }
    const data = Object.fromEntries(new FormData(event.currentTarget).entries());
    updateSuggestionFromForm(data, event.currentTarget);
    document.getElementById("edit-suggestion-modal").close();
    toast("Sugestão atualizada. Podes agora aprovar ou rejeitar.");
    renderAdmin();
  });
}

function openReportModal(pointId) {
  const modal = document.getElementById("report-modal");
  modal.querySelector('[name="point_id"]').value = pointId;
  modal.showModal();
}

function bindAdmin() {
  document.getElementById("login-form").addEventListener("submit", (event) => {
    event.preventDefault();
    state.adminAuthenticated = true;
    renderAdmin();
    toast("Sessão de gestor iniciada.");
  });
  document.getElementById("logout-admin").addEventListener("click", () => {
    state.adminAuthenticated = false;
    renderAdmin();
  });
}

function renderAdmin() {
  const login = document.getElementById("login-form");
  const session = document.getElementById("admin-session");
  const content = document.getElementById("admin-content");
  login.hidden = state.adminAuthenticated;
  session.hidden = !state.adminAuthenticated;
  if (!state.adminAuthenticated) {
    content.innerHTML = `<div class="empty-admin"><h2>Inicia sessão para gerir pontos, sugestões e denúncias.</h2><p class="muted">Credenciais de demonstração já preenchidas.</p></div>`;
    return;
  }

  const points = getPoints();
  const suggestions = getItems(storageKeys.suggestions);
  const reports = getItems(storageKeys.reports);
  const annualPoints = [...points].sort((a, b) => annualStatusRank(a) - annualStatusRank(b));
  content.innerHTML = `
    <div class="stats-grid">
      ${statCard("Pontos ativos", points.filter((point) => point.status === "ativo").length)}
      ${statCard("Pendentes", suggestions.filter((item) => item.status === "pendente").length)}
      ${statCard("Inativos", points.filter((point) => point.status === "inativo").length)}
      ${statCard("Denúncias por resolver", reports.filter((item) => item.status !== "resolvida").length)}
    </div>
    <div class="admin-tabs">
      <button class="secondary-button" data-admin-tab="points">Pontos</button>
      <button class="secondary-button" data-admin-tab="suggestions">Sugestões</button>
      <button class="secondary-button" data-admin-tab="reports">Denúncias</button>
      <button class="secondary-button" data-admin-tab="annual">Confirmação anual</button>
      <button class="secondary-button" data-export="csv">Exportar CSV</button>
    </div>
    <div id="admin-tab-content"></div>
  `;
  content.querySelectorAll("[data-admin-tab]").forEach((button) => {
    button.addEventListener("click", () => {
      state.adminTab = button.dataset.adminTab;
      renderAdmin();
    });
  });
  content.querySelector("[data-export]").addEventListener("click", exportCsv);
  const tab = document.getElementById("admin-tab-content");
  if (state.adminTab === "suggestions") tab.innerHTML = renderSuggestionsTable(suggestions);
  else if (state.adminTab === "reports") tab.innerHTML = renderReportsTable(reports, points);
  else if (state.adminTab === "annual") tab.innerHTML = renderAnnualTable(annualPoints);
  else tab.innerHTML = renderPointsTable(points);
  bindAdminActions();
}

function bindAdminActions() {
  document.querySelectorAll("[data-point-status]").forEach((button) => {
    button.addEventListener("click", () => {
      markPoint(button.dataset.pointId, { status: button.dataset.pointStatus });
      renderMap();
      renderList();
      renderAdmin();
    });
  });
  document.querySelectorAll("[data-edit-point]").forEach((button) => {
    button.addEventListener("click", () => openEditPointModal(button.dataset.editPoint));
  });
  document.querySelectorAll("[data-edit-suggestion]").forEach((button) => {
    button.addEventListener("click", () => openEditSuggestionModal(button.dataset.editSuggestion));
  });
  document.querySelectorAll("[data-approve-suggestion]").forEach((button) => {
    button.addEventListener("click", () => approveSuggestion(button.dataset.approveSuggestion));
  });
  document.querySelectorAll("[data-reject-suggestion]").forEach((button) => {
    button.addEventListener("click", () => updateSuggestion(button.dataset.rejectSuggestion, "rejeitada"));
  });
  document.querySelectorAll("[data-resolve-report]").forEach((button) => {
    button.addEventListener("click", () => resolveReport(button.dataset.resolveReport));
  });
  document.querySelectorAll("[data-delete-report]").forEach((button) => {
    button.addEventListener("click", () => deleteReport(button.dataset.deleteReport));
  });
  document.querySelectorAll("[data-deactivate-report-point]").forEach((button) => {
    button.addEventListener("click", () => deactivatePointFromReport(button.dataset.deactivateReportPoint));
  });
  document.querySelectorAll("[data-confirm-point]").forEach((button) => {
    button.addEventListener("click", () => confirmPointToday(button.dataset.confirmPoint));
  });
}

function renderPointsTable(points) {
  return tableWrap(`
    <table>
      <thead><tr><th>Nome</th><th>Localização</th><th>Tipo</th><th>Estado</th><th>Ações</th></tr></thead>
      <tbody>
        ${points.map((point) => `
          <tr>
            <td>${escapeHtml(point.name)}</td>
            <td>${escapeHtml(point.island)} · ${escapeHtml(point.municipality)} · ${escapeHtml(point.parish)}</td>
            <td>${escapeHtml(point.type)}</td>
            <td>${statusLabel(point.status)}</td>
            <td class="action-row">
              <button class="secondary-button" data-edit-point="${point.id}">Editar</button>
              <button class="secondary-button" data-point-id="${point.id}" data-point-status="ativo">Ativar</button>
              <button class="secondary-button" data-point-id="${point.id}" data-point-status="em revisão">Rever</button>
              <button class="secondary-button" data-point-id="${point.id}" data-point-status="inativo">Inativar</button>
            </td>
          </tr>
        `).join("")}
      </tbody>
    </table>
  `);
}

function renderSuggestionsTable(suggestions) {
  return tableWrap(`
    <table>
      <thead><tr><th>Sugestão</th><th>Localização</th><th>Contacto</th><th>Estado</th><th>Ações</th></tr></thead>
      <tbody>
        ${suggestions.map((item) => `
          <tr>
            <td><strong>${escapeHtml(item.proposed_name)}</strong><br><span class="muted">${escapeHtml(item.description)}</span></td>
            <td>${escapeHtml(item.island)} · ${escapeHtml(item.municipality)} · ${escapeHtml(item.parish)}</td>
            <td>${escapeHtml(item.email || "Não indicado")}</td>
            <td>${statusLabel(item.status)}</td>
            <td class="action-row">
              <button class="icon-button" data-edit-suggestion="${item.id}" title="Editar sugestão" aria-label="Editar sugestão">✎</button>
              <button class="secondary-button" data-approve-suggestion="${item.id}">Aprovar</button>
              <button class="secondary-button" data-reject-suggestion="${item.id}">Rejeitar</button>
            </td>
          </tr>
        `).join("") || '<tr><td colspan="5">Sem sugestões submetidas.</td></tr>'}
      </tbody>
    </table>
  `);
}

function renderReportsTable(reports, points) {
  return tableWrap(`
    <table>
      <thead><tr><th>Ponto</th><th>Motivo</th><th>Descrição</th><th>Estado</th><th>Ações</th></tr></thead>
      <tbody>
        ${reports.map((item) => {
          const point = points.find((entry) => entry.id === item.point_id);
          return `
            <tr>
              <td>${escapeHtml(point?.name || "Ponto removido")}</td>
              <td>${escapeHtml(item.report_reason)}</td>
              <td>${escapeHtml(item.report_description)}</td>
              <td>${statusLabel(item.status)}</td>
              <td class="action-row">
                ${point?.email ? `<a class="icon-button" href="${escapeHtml(reportMailto(item, point))}" title="Pedir confirmação por email" aria-label="Pedir confirmação por email">✉</a>` : `<span class="icon-button disabled-action" title="Sem email do responsável">✉</span>`}
                <button class="icon-button" data-resolve-report="${item.id}" title="Marcar denúncia como resolvida" aria-label="Marcar denúncia como resolvida">✓</button>
                <button class="icon-button danger-button" data-delete-report="${item.id}" title="Eliminar denúncia não confirmada" aria-label="Eliminar denúncia não confirmada">×</button>
                ${point ? `<button class="icon-button danger-button" data-deactivate-report-point="${item.id}" title="Desativar ponto se denúncia confirmada" aria-label="Desativar ponto se denúncia confirmada">⏻</button>` : ""}
              </td>
            </tr>
          `;
        }).join("") || '<tr><td colspan="5">Sem denúncias recebidas.</td></tr>'}
      </tbody>
    </table>
  `);
}

function renderAnnualTable(points) {
  return tableWrap(`
    <table>
      <thead><tr><th>Ponto</th><th>Responsável</th><th>Última confirmação</th><th>Estado</th><th>Ações</th></tr></thead>
      <tbody>
        ${points.map((point) => {
          const annual = getAnnualStatus(point);
          return `
          <tr class="annual-row annual-${annual.level}">
            <td>${escapeHtml(point.name)}</td>
            <td>${escapeHtml(point.email || "Sem email")}</td>
            <td>${escapeHtml(point.last_confirmed_at || "Nunca")}</td>
            <td><span class="annual-badge annual-badge-${annual.level}">${escapeHtml(annual.label)}</span><br><span class="muted">${escapeHtml(annual.detail)}</span></td>
            <td class="action-row">
              ${point.email ? `<a class="icon-button" href="${escapeHtml(annualMailto(point))}" title="Enviar email de confirmação" aria-label="Enviar email de confirmação">✉</a>` : `<span class="icon-button disabled-action" title="Sem email do responsável" aria-label="Sem email do responsável">✉</span>`}
              <button class="icon-button confirm-button" type="button" data-confirm-point="${point.id}" title="Dados confirmados hoje" aria-label="Dados confirmados hoje">✓</button>
            </td>
          </tr>
        `;
        }).join("") || '<tr><td colspan="5">Sem pontos registados.</td></tr>'}
      </tbody>
    </table>
  `);
}

function openEditPointModal(pointId) {
  const point = getPoints().find((item) => item.id === pointId);
  if (!point) return;
  const modal = document.getElementById("edit-point-modal");
  modal.querySelector('[name="id"]').value = point.id;
  document.getElementById("edit-point-fields").innerHTML = `
    <div class="form-grid">
      <label>Nome do ponto<input name="name" required value="${escapeHtml(point.name)}" /></label>
      <label>Tipo de ponto<select name="type" required>${optionsHtml(pointTypes, point.type)}</select></label>
      <label>Ilha<select name="island" required>${optionsHtml(islands.map((island) => island.name), point.island)}</select></label>
      <label>Concelho<select name="municipality" required></select></label>
      <label>Freguesia<select name="parish" required></select></label>
      <label>Morada<input name="address" required value="${escapeHtml(point.address)}" /></label>
      <label>Latitude<input name="latitude" type="number" step="0.000001" value="${escapeHtml(point.latitude)}" /></label>
      <label>Longitude<input name="longitude" type="number" step="0.000001" value="${escapeHtml(point.longitude)}" /></label>
      <label>Entidade responsável<input name="responsible_entity" value="${escapeHtml(point.responsible_entity)}" /></label>
      <label>Pessoa de contacto<input name="contact_person" value="${escapeHtml(point.contact_person)}" /></label>
      <label>Telefone<input name="phone" value="${escapeHtml(point.phone)}" /></label>
      <label>Email<input name="email" type="email" value="${escapeHtml(point.email)}" /></label>
      <label>Website ou rede social<input name="website" type="url" value="${escapeHtml(point.website)}" /></label>
      <label>Estado<select name="status">${optionsHtml(["ativo", "pendente", "inativo", "denunciado", "em revisão"], point.status)}</select></label>
      <label>Custo<select name="cost">${optionsHtml(["gratuito", "pago", "misto"], point.cost || "misto")}</select></label>
      <label>Percentagem de desconto<select name="discount_percent">${optionsHtml(discountPercentages, point.discount_percent || "Sem desconto")}</select></label>
      <label>Ambiente<select name="environment">${optionsHtml(["indoor", "outdoor", "misto"], point.environment || "misto")}</select></label>
      <label>Última confirmação<input name="last_confirmed_at" type="date" value="${escapeHtml((point.last_confirmed_at || "").slice(0, 10))}" /></label>
      <label>Imagem pública<input name="image_url" value="${escapeHtml(point.image_url || "")}" placeholder="URL ou imagem embebida" /></label>
    </div>
    <fieldset class="schedule-fieldset">
      <legend>Horário de funcionamento</legend>
      <div class="schedule-grid">
        <label>Dias úteis - abertura<select name="opening_weekdays_open">${timeOptionsHtml(point.opening_weekdays_open)}</select></label>
        <label>Dias úteis - encerramento<select name="opening_weekdays_close">${timeOptionsHtml(point.opening_weekdays_close)}</select></label>
        <label>Sábado - abertura<select name="opening_saturday_open">${timeOptionsHtml(point.opening_saturday_open)}</select></label>
        <label>Sábado - encerramento<select name="opening_saturday_close">${timeOptionsHtml(point.opening_saturday_close)}</select></label>
        <label>Domingo/feriados - abertura<select name="opening_sunday_open">${timeOptionsHtml(point.opening_sunday_open)}</select></label>
        <label>Domingo/feriados - encerramento<select name="opening_sunday_close">${timeOptionsHtml(point.opening_sunday_close)}</select></label>
        <label>Almoço - início de encerramento<select name="lunch_closure_start">${timeOptionsHtml(point.lunch_closure_start, true)}</select></label>
        <label>Almoço - fim de encerramento<select name="lunch_closure_end">${timeOptionsHtml(point.lunch_closure_end, true)}</select></label>
        <label>Jantar - início de encerramento<select name="dinner_closure_start">${timeOptionsHtml(point.dinner_closure_start, true)}</select></label>
        <label>Jantar - fim de encerramento<select name="dinner_closure_end">${timeOptionsHtml(point.dinner_closure_end, true)}</select></label>
      </div>
    </fieldset>
    <fieldset>
      <legend>Atividades disponíveis</legend>
      <div class="choice-grid">${checkboxGroupHtml("activities", activities, point.activities || [])}</div>
    </fieldset>
    <fieldset>
      <legend>Faixas etárias adequadas</legend>
      <div class="choice-grid">${checkboxGroupHtml("age_groups", ageGroups, point.age_groups || [])}</div>
    </fieldset>
    <label>Descrição resumida<textarea name="description" required>${escapeHtml(point.description)}</textarea></label>
    <label>Descontos disponíveis<textarea name="discounts">${escapeHtml(point.discounts || "")}</textarea></label>
    <label>Informação de acessibilidade<textarea name="accessibility_info">${escapeHtml(point.accessibility_info)}</textarea></label>
  `;
  const municipalitySelect = modal.querySelector('select[name="municipality"]');
  const parishSelect = modal.querySelector('select[name="parish"]');
  setOptions(municipalitySelect, getMunicipalities(point.island), false);
  municipalitySelect.value = point.municipality;
  setOptions(parishSelect, getParishes(point.island, point.municipality), false);
  parishSelect.value = point.parish;
  bindDependentGeoSelects(modal);
  municipalitySelect.value = point.municipality;
  setOptions(parishSelect, getParishes(point.island, point.municipality), false);
  parishSelect.value = point.parish;
  modal.showModal();
}

function openEditSuggestionModal(suggestionId) {
  const suggestion = getItems(storageKeys.suggestions).find((item) => item.id === suggestionId);
  if (!suggestion) return;
  const modal = document.getElementById("edit-suggestion-modal");
  modal.querySelector('[name="id"]').value = suggestion.id;
  document.getElementById("edit-suggestion-fields").innerHTML = `
    <div class="form-grid">
      <label>Nome do ponto<input name="proposed_name" required value="${escapeHtml(suggestion.proposed_name)}" /></label>
      <label>Tipo de ponto<select name="proposed_type" required>${optionsHtml(pointTypes, suggestion.proposed_type)}</select></label>
      <label>Ilha<select name="island" required>${optionsHtml(islands.map((island) => island.name), suggestion.island)}</select></label>
      <label>Concelho<select name="municipality" required></select></label>
      <label>Freguesia<select name="parish" required></select></label>
      <label>Morada<input name="address" required value="${escapeHtml(suggestion.address)}" /></label>
      <label>Latitude<input name="latitude" type="number" step="0.000001" value="${escapeHtml(suggestion.latitude ?? "")}" /></label>
      <label>Longitude<input name="longitude" type="number" step="0.000001" value="${escapeHtml(suggestion.longitude ?? "")}" /></label>
      <label>Entidade responsável<input name="responsible_entity" value="${escapeHtml(suggestion.responsible_entity || "")}" /></label>
      <label>Pessoa de contacto<input name="contact_person" value="${escapeHtml(suggestion.contact_person || "")}" /></label>
      <label>Telefone<input name="phone" value="${escapeHtml(suggestion.phone || "")}" /></label>
      <label>Email<input name="email" type="email" value="${escapeHtml(suggestion.email || "")}" /></label>
      <label>Website ou rede social<input name="website" type="url" value="${escapeHtml(suggestion.website || "")}" /></label>
      <label>Estado<select name="status">${optionsHtml(["pendente", "em revisão", "aprovada", "rejeitada"], suggestion.status || "pendente")}</select></label>
      <label>Percentagem de desconto<select name="discount_percent">${optionsHtml(discountPercentages, suggestion.discount_percent || "Sem desconto")}</select></label>
      <label>Imagem pública<input name="image_url" value="${escapeHtml(suggestion.image_url || "")}" placeholder="URL ou imagem embebida" /></label>
    </div>
    <fieldset class="schedule-fieldset">
      <legend>Horário de funcionamento</legend>
      <div class="schedule-grid">
        <label>Dias úteis - abertura<select name="opening_weekdays_open">${timeOptionsHtml(suggestion.opening_weekdays_open)}</select></label>
        <label>Dias úteis - encerramento<select name="opening_weekdays_close">${timeOptionsHtml(suggestion.opening_weekdays_close)}</select></label>
        <label>Sábado - abertura<select name="opening_saturday_open">${timeOptionsHtml(suggestion.opening_saturday_open)}</select></label>
        <label>Sábado - encerramento<select name="opening_saturday_close">${timeOptionsHtml(suggestion.opening_saturday_close)}</select></label>
        <label>Domingo/feriados - abertura<select name="opening_sunday_open">${timeOptionsHtml(suggestion.opening_sunday_open)}</select></label>
        <label>Domingo/feriados - encerramento<select name="opening_sunday_close">${timeOptionsHtml(suggestion.opening_sunday_close)}</select></label>
        <label>Almoço - início de encerramento<select name="lunch_closure_start">${timeOptionsHtml(suggestion.lunch_closure_start, true)}</select></label>
        <label>Almoço - fim de encerramento<select name="lunch_closure_end">${timeOptionsHtml(suggestion.lunch_closure_end, true)}</select></label>
        <label>Jantar - início de encerramento<select name="dinner_closure_start">${timeOptionsHtml(suggestion.dinner_closure_start, true)}</select></label>
        <label>Jantar - fim de encerramento<select name="dinner_closure_end">${timeOptionsHtml(suggestion.dinner_closure_end, true)}</select></label>
      </div>
    </fieldset>
    <fieldset>
      <legend>Atividades disponíveis</legend>
      <div class="choice-grid">${checkboxGroupHtml("activities", activities, suggestion.activities || [])}</div>
    </fieldset>
    <fieldset>
      <legend>Faixas etárias adequadas</legend>
      <div class="choice-grid">${checkboxGroupHtml("age_groups", ageGroups, suggestion.age_groups || [])}</div>
    </fieldset>
    <label>Descrição resumida<textarea name="description" required>${escapeHtml(suggestion.description || "")}</textarea></label>
    <label>Descontos disponíveis<textarea name="discounts">${escapeHtml(suggestion.discounts || "")}</textarea></label>
    <label>Notas internas do gestor<textarea name="admin_notes">${escapeHtml(suggestion.admin_notes || "")}</textarea></label>
  `;
  const municipalitySelect = modal.querySelector('select[name="municipality"]');
  const parishSelect = modal.querySelector('select[name="parish"]');
  setOptions(municipalitySelect, getMunicipalities(suggestion.island), false);
  municipalitySelect.value = suggestion.municipality;
  setOptions(parishSelect, getParishes(suggestion.island, suggestion.municipality), false);
  parishSelect.value = suggestion.parish;
  bindDependentGeoSelects(modal);
  municipalitySelect.value = suggestion.municipality;
  setOptions(parishSelect, getParishes(suggestion.island, suggestion.municipality), false);
  parishSelect.value = suggestion.parish;
  modal.showModal();
}

function updatePointFromForm(data) {
  const points = getPoints();
  const point = points.find((item) => item.id === data.id);
  if (!point) return;
  Object.assign(point, {
    name: data.name,
    type: data.type,
    island: data.island,
    municipality: data.municipality,
    parish: data.parish,
    address: data.address,
    latitude: Number(data.latitude),
    longitude: Number(data.longitude),
    responsible_entity: data.responsible_entity,
    contact_person: data.contact_person,
    phone: data.phone,
    email: data.email,
    website: data.website,
    activities: getCheckedValues(document.getElementById("edit-point-form"), "activities"),
    age_groups: getCheckedValues(document.getElementById("edit-point-form"), "age_groups"),
    description: data.description,
    opening_hours: buildOpeningHours(data),
    opening_weekdays_open: data.opening_weekdays_open,
    opening_weekdays_close: data.opening_weekdays_close,
    opening_saturday_open: data.opening_saturday_open,
    opening_saturday_close: data.opening_saturday_close,
    opening_sunday_open: data.opening_sunday_open,
    opening_sunday_close: data.opening_sunday_close,
    lunch_closure_start: data.lunch_closure_start,
    lunch_closure_end: data.lunch_closure_end,
    dinner_closure_start: data.dinner_closure_start,
    dinner_closure_end: data.dinner_closure_end,
    accessibility_info: data.accessibility_info,
    discounts: data.discounts,
    discount_percent: data.discount_percent,
    image_url: data.image_url,
    status: data.status,
    cost: data.cost,
    environment: data.environment,
    last_confirmed_at: data.last_confirmed_at,
    updated_at: new Date().toISOString()
  });
  setItems(storageKeys.points, points);
}

function updateSuggestionFromForm(data, form) {
  const suggestions = getItems(storageKeys.suggestions);
  const suggestion = suggestions.find((item) => item.id === data.id);
  if (!suggestion) return;
  Object.assign(suggestion, {
    proposed_name: data.proposed_name,
    proposed_type: data.proposed_type,
    island: data.island,
    municipality: data.municipality,
    parish: data.parish,
    address: data.address,
    latitude: data.latitude ? Number(data.latitude) : null,
    longitude: data.longitude ? Number(data.longitude) : null,
    responsible_entity: data.responsible_entity,
    contact_person: data.contact_person,
    phone: data.phone,
    email: data.email,
    website: data.website,
    activities: getCheckedValues(form, "activities"),
    age_groups: getCheckedValues(form, "age_groups"),
    description: data.description,
    opening_hours: buildOpeningHours(data),
    opening_weekdays_open: data.opening_weekdays_open,
    opening_weekdays_close: data.opening_weekdays_close,
    opening_saturday_open: data.opening_saturday_open,
    opening_saturday_close: data.opening_saturday_close,
    opening_sunday_open: data.opening_sunday_open,
    opening_sunday_close: data.opening_sunday_close,
    lunch_closure_start: data.lunch_closure_start,
    lunch_closure_end: data.lunch_closure_end,
    dinner_closure_start: data.dinner_closure_start,
    dinner_closure_end: data.dinner_closure_end,
    discounts: data.discounts,
    discount_percent: data.discount_percent,
    status: data.status,
    admin_notes: data.admin_notes,
    reviewed_at: data.status === "pendente" ? suggestion.reviewed_at : new Date().toISOString()
  });
  setItems(storageKeys.suggestions, suggestions);
}

function optionsHtml(options, selected = "") {
  return options.map((option) => `<option value="${escapeHtml(option)}"${option === selected ? " selected" : ""}>${escapeHtml(option)}</option>`).join("");
}

function getTimeOptions(includeClosed = true) {
  const times = [];
  for (let hour = 0; hour < 24; hour += 1) {
    for (const minute of [0, 30]) {
      times.push(`${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}`);
    }
  }
  return includeClosed ? ["Encerrado", ...times] : times;
}

function timeOptionsHtml(selected = "", optional = false) {
  const placeholder = optional ? '<option value="">Sem encerramento</option>' : '<option value="">A definir</option>';
  return placeholder + getTimeOptions(!optional).map((time) => `<option value="${time}"${time === selected ? " selected" : ""}>${time}</option>`).join("");
}

function populateTimeSelects(scope) {
  scope.querySelectorAll("[data-time-select]").forEach((select) => {
    select.innerHTML = timeOptionsHtml(select.value, select.dataset.timeSelect === "optional");
  });
}

function checkboxGroupHtml(name, options, selected = []) {
  const selectedSet = new Set(selected);
  return options.map((option) => `
    <label class="choice-label">
      <input type="checkbox" name="${name}" value="${escapeHtml(option)}"${selectedSet.has(option) ? " checked" : ""} />
      <span>${escapeHtml(option)}</span>
    </label>
  `).join("");
}

function getCheckedValues(scope, name) {
  return [...scope.querySelectorAll(`input[name="${name}"]:checked`)].map((input) => input.value);
}

function buildOpeningHours(data) {
  const parts = [];
  const weekdays = formatDayHours("Dias úteis", data.opening_weekdays_open, data.opening_weekdays_close);
  const saturday = formatDayHours("Sábado", data.opening_saturday_open, data.opening_saturday_close);
  const sunday = formatDayHours("Domingo/feriados", data.opening_sunday_open, data.opening_sunday_close);
  if (weekdays) parts.push(weekdays);
  if (saturday) parts.push(saturday);
  if (sunday) parts.push(sunday);
  if (data.lunch_closure_start && data.lunch_closure_end) parts.push(`Almoço: encerrado ${data.lunch_closure_start}-${data.lunch_closure_end}`);
  if (data.dinner_closure_start && data.dinner_closure_end) parts.push(`Jantar: encerrado ${data.dinner_closure_start}-${data.dinner_closure_end}`);
  return parts.join(" · ") || "A confirmar";
}

function formatOpeningHours(point) {
  if (point.opening_weekdays_open || point.opening_saturday_open || point.opening_sunday_open || point.lunch_closure_start || point.dinner_closure_start) {
    return buildOpeningHours(point);
  }
  if (point.opening_weekdays || point.opening_saturday || point.opening_sunday || point.lunch_closure || point.dinner_closure) {
    return [
      point.opening_weekdays ? `Dias úteis: ${point.opening_weekdays}` : "",
      point.opening_saturday ? `Sábado: ${point.opening_saturday}` : "",
      point.opening_sunday ? `Domingo/feriados: ${point.opening_sunday}` : "",
      point.lunch_closure ? `Almoço: encerrado ${point.lunch_closure}` : "",
      point.dinner_closure ? `Jantar: encerrado ${point.dinner_closure}` : ""
    ].filter(Boolean).join(" · ");
  }
  return point.opening_hours || "A confirmar";
}

function formatDayHours(label, open, close) {
  if (!open && !close) return "";
  if (open === "Encerrado" || close === "Encerrado") return `${label}: Encerrado`;
  if (open && close) return `${label}: ${open}-${close}`;
  return `${label}: ${open || "?"}-${close || "?"}`;
}

function formatAgeGroups(point) {
  return point.age_groups?.length ? point.age_groups.join(", ") : "Não indicado";
}

function formatDiscounts(point) {
  return point.discounts || "Não indicado";
}

function formatDiscountPercent(point) {
  return point.discount_percent && point.discount_percent !== "Sem desconto" ? point.discount_percent : "Sem desconto ativo";
}

function hasDiscount(point) {
  return Boolean(point.discount_percent && point.discount_percent !== "Sem desconto");
}

function pointImage(point) {
  if (point.image_url) return `url("${escapeCssUrl(point.image_url)}")`;
  return geoImage(point.island || point.municipality || point.parish || point.name, "point");
}

function geoImage(label, type = "island") {
  const hue = hashText(label) % 360;
  const hue2 = (hue + 72) % 360;
  const hue3 = (hue + 138) % 360;
  const title = escapeSvg(label);
  const village = type === "parish" || type === "municipality";
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 520">
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="hsl(${hue}, 72%, 78%)"/>
          <stop offset="0.52" stop-color="hsl(${hue2}, 64%, 82%)"/>
          <stop offset="1" stop-color="hsl(${hue3}, 60%, 74%)"/>
        </linearGradient>
        <linearGradient id="sea" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stop-color="#0b6f9e"/>
          <stop offset="1" stop-color="#2f8f67"/>
        </linearGradient>
      </defs>
      <rect width="900" height="520" fill="url(#sky)"/>
      <circle cx="740" cy="92" r="50" fill="#fff4bf" opacity="0.92"/>
      <path d="M0 290 C120 255 210 290 320 250 C430 210 530 245 640 218 C760 188 820 216 900 198 L900 520 L0 520 Z" fill="hsl(${hue2}, 42%, 36%)"/>
      <path d="M0 330 C130 302 230 337 335 302 C455 262 560 304 675 270 C780 238 840 260 900 246 L900 520 L0 520 Z" fill="hsl(${hue}, 42%, 31%)" opacity="0.88"/>
      <path d="M0 385 C155 356 280 392 455 362 C620 334 745 374 900 342 L900 520 L0 520 Z" fill="url(#sea)"/>
      <path d="M0 408 C160 380 302 415 462 388 C625 360 750 396 900 370" fill="none" stroke="white" stroke-width="9" opacity="0.55"/>
      ${village ? '<g opacity="0.9"><rect x="118" y="282" width="56" height="48" fill="#ffffff"/><path d="M112 284 L146 258 L180 284 Z" fill="#c85f42"/><rect x="202" y="268" width="66" height="62" fill="#f9fbf8"/><path d="M194 270 L235 240 L276 270 Z" fill="#d0744e"/><rect x="304" y="294" width="48" height="38" fill="#ffffff"/><path d="M298 296 L328 274 L358 296 Z" fill="#be563e"/></g>' : '<path d="M300 230 C355 142 446 132 510 230 C455 212 374 210 300 230 Z" fill="#ffffff" opacity="0.38"/>'}
      <text x="36" y="70" font-family="Arial, sans-serif" font-size="42" font-weight="800" fill="#ffffff" opacity="0.95">${title}</text>
    </svg>
  `;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
}

function hashText(value) {
  return [...String(value || "Açores")].reduce((hash, char) => ((hash << 5) - hash + char.charCodeAt(0)) >>> 0, 0);
}

function escapeSvg(value) {
  return String(value || "").replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}

function escapeCssUrl(value) {
  return String(value || "").replaceAll("\\", "\\\\").replaceAll('"', '\\"').replaceAll("\n", "");
}

function readFileAsDataUrl(file) {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.addEventListener("load", () => resolve(reader.result || ""));
    reader.addEventListener("error", () => resolve(""));
    reader.readAsDataURL(file);
  });
}

function shortSummary(text, max = 120) {
  const value = String(text || "Sem descrição resumida.").trim();
  return value.length > max ? `${value.slice(0, max - 1)}…` : value;
}

function approveSuggestion(id) {
  const suggestions = getItems(storageKeys.suggestions);
  const suggestion = suggestions.find((item) => item.id === id);
  if (!suggestion) return;
  const points = getPoints();
  points.push({
    id: crypto.randomUUID(),
    name: suggestion.proposed_name,
    type: suggestion.proposed_type,
    island: suggestion.island,
    municipality: suggestion.municipality,
    parish: suggestion.parish,
    address: suggestion.address,
    latitude: suggestion.latitude || islands.find((island) => island.name === suggestion.island)?.center[0] || 38.2,
    longitude: suggestion.longitude || islands.find((island) => island.name === suggestion.island)?.center[1] || -27.4,
    responsible_entity: suggestion.responsible_entity,
    contact_person: suggestion.contact_person,
    phone: suggestion.phone,
    email: suggestion.email,
    website: suggestion.website,
    activities: suggestion.activities,
    age_groups: suggestion.age_groups,
    description: suggestion.description,
    opening_hours: suggestion.opening_hours,
    opening_weekdays_open: suggestion.opening_weekdays_open,
    opening_weekdays_close: suggestion.opening_weekdays_close,
    opening_saturday_open: suggestion.opening_saturday_open,
    opening_saturday_close: suggestion.opening_saturday_close,
    opening_sunday_open: suggestion.opening_sunday_open,
    opening_sunday_close: suggestion.opening_sunday_close,
    lunch_closure_start: suggestion.lunch_closure_start,
    lunch_closure_end: suggestion.lunch_closure_end,
    dinner_closure_start: suggestion.dinner_closure_start,
    dinner_closure_end: suggestion.dinner_closure_end,
    discounts: suggestion.discounts,
    discount_percent: suggestion.discount_percent || "Sem desconto",
    image_url: suggestion.image_url || "",
    accessibility_info: "",
    status: "ativo",
    cost: "misto",
    environment: "indoor",
    last_confirmed_at: new Date().toISOString().slice(0, 10),
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  });
  setItems(storageKeys.points, points);
  suggestion.status = "aprovada";
  suggestion.reviewed_at = new Date().toISOString();
  setItems(storageKeys.suggestions, suggestions);
  if (suggestion.submitted_by_email) addEmail("Sugestão aprovada", `O ponto ${suggestion.proposed_name} foi aprovado.`);
  toast("Sugestão aprovada e publicada no mapa.");
  renderMap();
  renderList();
  renderAdmin();
}

function updateSuggestion(id, status) {
  const suggestions = getItems(storageKeys.suggestions);
  const suggestion = suggestions.find((item) => item.id === id);
  if (!suggestion) return;
  suggestion.status = status;
  suggestion.reviewed_at = new Date().toISOString();
  setItems(storageKeys.suggestions, suggestions);
  if (suggestion.submitted_by_email) addEmail("Sugestão rejeitada", `O ponto ${suggestion.proposed_name} foi rejeitado.`);
  toast("Sugestão atualizada.");
  renderAdmin();
}

function resolveReport(id) {
  const reports = getItems(storageKeys.reports);
  const report = reports.find((item) => item.id === id);
  if (!report) return;
  report.status = "resolvida";
  report.resolved_at = new Date().toISOString();
  setItems(storageKeys.reports, reports);
  toast("Denúncia marcada como resolvida.");
  renderAdmin();
}

function deleteReport(id) {
  const reports = getItems(storageKeys.reports).filter((report) => report.id !== id);
  setItems(storageKeys.reports, reports);
  toast("Denúncia eliminada.");
  renderAdmin();
}

function deactivatePointFromReport(reportId) {
  const report = getItems(storageKeys.reports).find((item) => item.id === reportId);
  if (!report) return;
  markPoint(report.point_id, { status: "inativo" });
  report.status = "confirmada";
  report.resolved_at = new Date().toISOString();
  const reports = getItems(storageKeys.reports).map((item) => item.id === reportId ? report : item);
  setItems(storageKeys.reports, reports);
  toast("Ponto desativado e denúncia marcada como confirmada.");
  renderMap();
  renderList();
  renderAdmin();
}

function confirmPointToday(pointId) {
  const today = new Date().toISOString().slice(0, 10);
  markPoint(pointId, {
    last_confirmed_at: today
  });
  toast("Dados marcados como confirmados hoje.");
  renderAdmin();
}

function markPoint(id, patch) {
  const points = getPoints();
  const point = points.find((item) => item.id === id);
  if (!point) return;
  Object.assign(point, patch, { updated_at: new Date().toISOString() });
  setItems(storageKeys.points, points);
}

function getAnnualStatus(point) {
  const days = daysSince(point.last_confirmed_at);
  if (days >= 365) {
    return {
      level: "overdue",
      label: "Confirmação vencida",
      detail: `${days} dias desde a última confirmação`
    };
  }
  if (days >= 335) {
    return {
      level: "warning",
      label: "Confirmação próxima",
      detail: `Faltam ${365 - days} dias para completar 1 ano`
    };
  }
  return {
    level: "current",
    label: "Em dia",
    detail: `${days} dias desde a última confirmação`
  };
}

function annualStatusRank(point) {
  const status = getAnnualStatus(point);
  if (status.level === "overdue") return 0;
  if (status.level === "warning") return 1;
  return 2;
}

function annualMailto(point) {
  const subject = "Confirmação de ponto de atividade física";
  const body = [
    "Exmo./a responsável,",
    "",
    "Solicitamos a confirmação anual dos dados do seguinte ponto de atividade física:",
    "",
    `Nome: ${point.name || ""}`,
    `Tipo: ${point.type || ""}`,
    `Ilha: ${point.island || ""}`,
    `Concelho: ${point.municipality || ""}`,
    `Freguesia: ${point.parish || ""}`,
    `Morada: ${point.address || ""}`,
    `Coordenadas GPS: ${point.latitude || ""}, ${point.longitude || ""}`,
    `Entidade responsável: ${point.responsible_entity || ""}`,
    `Pessoa de contacto: ${point.contact_person || ""}`,
    `Telefone: ${point.phone || ""}`,
    `Email: ${point.email || ""}`,
    `Website/rede social: ${point.website || ""}`,
    `Atividades disponíveis: ${(point.activities || []).join(", ")}`,
    `Faixas etárias adequadas: ${(point.age_groups || []).join(", ")}`,
    `Horário: ${formatOpeningHours(point)}`,
    `Descontos disponíveis: ${point.discounts || "Não indicado"}`,
    `Acessibilidade: ${point.accessibility_info || "Não indicado"}`,
    `Descrição: ${point.description || ""}`,
    `Última confirmação registada: ${point.last_confirmed_at || "Nunca"}`,
    "",
    "Agradecemos que confirme se estes dados continuam corretos ou indique as alterações necessárias.",
    "",
    "Com os melhores cumprimentos,"
  ].join("\n");
  return buildMailto(point.email, subject, body);
}

function reportMailto(report, point) {
  const subject = "Confirmação de denúncia de ponto de atividade física";
  const body = [
    "Exmo./a responsável,",
    "",
    "Recebemos uma denúncia relativa ao seguinte ponto de atividade física e solicitamos confirmação da veracidade da informação:",
    "",
    `Ponto: ${point.name || ""}`,
    `Ilha/concelho/freguesia: ${point.island || ""} · ${point.municipality || ""} · ${point.parish || ""}`,
    `Morada: ${point.address || ""}`,
    `Motivo da denúncia: ${report.report_reason || ""}`,
    `Descrição da denúncia: ${report.report_description || ""}`,
    `Data da denúncia: ${report.created_at ? new Date(report.created_at).toLocaleDateString("pt-PT") : ""}`,
    "",
    "Agradecemos que confirme se a denúncia é verdadeira e, se necessário, envie os dados atualizados.",
    "",
    "Com os melhores cumprimentos,"
  ].join("\n");
  return buildMailto(point.email, subject, body);
}

function buildMailto(email, subject, body) {
  const cleanEmail = String(email || "").trim();
  return `mailto:${cleanEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

function openDiscountVoucher(pointId) {
  const point = getPoints().find((item) => item.id === pointId);
  if (!point || !hasDiscount(point)) return;
  const code = `MAFA-${point.id}-${new Date().toISOString().slice(0, 10).replaceAll("-", "")}`.toUpperCase();
  const voucher = window.open("", "_blank", "width=820,height=900");
  if (!voucher) {
    toast("Não foi possível abrir o cupão. Verifica se o bloqueador de pop-ups está ativo.");
    return;
  }
  voucher.document.write(`
    <!doctype html>
    <html lang="pt-PT">
      <head>
        <meta charset="utf-8" />
        <title>Cupão de desconto - ${escapeHtml(point.name)}</title>
        <style>
          @page { size: A4 portrait; margin: 14mm; }
          body { font-family: Arial, sans-serif; margin: 0; padding: 0; color: #16313a; background: white; font-size: 12pt; line-height: 1.35; }
          .voucher { width: 100%; min-height: 88mm; padding: 12mm; background: white; border: 2px solid #0b6f9e; border-radius: 10px; box-sizing: border-box; }
          h1 { margin: 0 0 6px; font-size: 18pt; }
          p { margin: 6px 0; }
          .discount { margin: 10px 0; padding: 12px; color: white; background: #064b6e; border-radius: 8px; font-size: 28pt; font-weight: 800; text-align: center; }
          dl { display: grid; grid-template-columns: 135px 1fr; gap: 7px 10px; margin: 10px 0; }
          dt { font-weight: 800; }
          dd { margin: 0; }
          .code { margin-top: 10px; padding: 10px; background: #e7f3f7; border-radius: 8px; font-size: 12pt; font-weight: 800; text-align: center; }
          .note { margin-top: 10px; color: #64757b; font-size: 12pt; }
          @media screen { body { padding: 32px; background: #eef7f5; } .voucher { max-width: 720px; margin: 0 auto; } }
          @media print { body { background: white; } .voucher { page-break-inside: avoid; break-inside: avoid; border-color: #16313a; } }
        </style>
      </head>
      <body>
        <section class="voucher">
          <h1>Mapa da Atividade Física dos Açores</h1>
          <p>Cupão de desconto para utilização no ponto aderente.</p>
          <div class="discount">${escapeHtml(point.discount_percent)} de desconto</div>
          <dl>
            <dt>Ponto</dt><dd>${escapeHtml(point.name)}</dd>
            <dt>Localização</dt><dd>${escapeHtml(point.island)} · ${escapeHtml(point.municipality)} · ${escapeHtml(point.parish)}</dd>
            <dt>Morada</dt><dd>${escapeHtml(point.address)}</dd>
            <dt>Condições</dt><dd>${escapeHtml(point.discounts || "Consultar condições no local.")}</dd>
            <dt>Emitido em</dt><dd>${new Date().toLocaleDateString("pt-PT")}</dd>
          </dl>
          <div class="code">Código: ${escapeHtml(code)}</div>
          <p class="note">Apresente este cupão no ponto de atividade física. A aplicação do desconto está sujeita às condições definidas pela entidade aderente.</p>
        </section>
        <script>window.print();<\/script>
      </body>
    </html>
  `);
  voucher.document.close();
}

function exportCsv() {
  const headers = ["id", "name", "type", "island", "municipality", "parish", "address", "latitude", "longitude", "status", "last_confirmed_at"];
  const rows = getPoints().map((point) => headers.map((header) => `"${String(point[header] || "").replaceAll('"', '""')}"`).join(","));
  const blob = new Blob([[headers.join(","), ...rows].join("\n")], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "pontos-atividade-fisica-acores.csv";
  link.click();
  URL.revokeObjectURL(url);
}

function addEmail(subject, body) {
  const outbox = getItems(storageKeys.outbox);
  outbox.push({ id: crypto.randomUUID(), subject, body, created_at: new Date().toISOString(), status: "simulado" });
  setItems(storageKeys.outbox, outbox);
}

function getMunicipalities(islandName = "") {
  const source = islandName ? islands.filter((island) => island.name === islandName) : islands;
  return source.flatMap((island) => island.municipalities.map((municipality) => municipality.name));
}

function getParishes(islandName = "", municipalityName = "") {
  const source = islandName ? islands.filter((island) => island.name === islandName) : islands;
  return source.flatMap((island) => island.municipalities)
    .filter((municipality) => !municipalityName || municipality.name === municipalityName)
    .flatMap((municipality) => municipality.parishes);
}

function findMunicipality(islandName, municipalityName) {
  return islands.find((island) => island.name === islandName)?.municipalities.find((municipality) => municipality.name === municipalityName);
}

function findIslandByMunicipality(municipalityName) {
  return islands.find((island) => island.municipalities.some((municipality) => municipality.name === municipalityName));
}

function countMunicipalities(island) {
  return island.municipalities.length;
}

function countParishes(island) {
  return island.municipalities.reduce((total, municipality) => total + municipality.parishes.length, 0);
}

function countActivePoints(criteria) {
  return getPoints().filter((point) => {
    if (!["ativo", "denunciado", "em revisão"].includes(point.status)) return false;
    if (criteria.island && point.island !== criteria.island) return false;
    if (criteria.municipality && point.municipality !== criteria.municipality) return false;
    if (criteria.parish && point.parish !== criteria.parish) return false;
    return true;
  }).length;
}

function bindDependentGeoSelects(scope) {
  const islandSelect = scope.querySelector('select[name="island"]');
  const municipalitySelect = scope.querySelector('select[name="municipality"]');
  const parishSelect = scope.querySelector('select[name="parish"]');
  if (!islandSelect || !municipalitySelect || !parishSelect) return;
  const syncParishes = () => {
    setOptions(parishSelect, getParishes(islandSelect.value, municipalitySelect.value), false);
  };
  const syncMunicipalities = () => {
    setOptions(municipalitySelect, getMunicipalities(islandSelect.value), false);
    syncParishes();
  };
  islandSelect.addEventListener("change", syncMunicipalities);
  municipalitySelect.addEventListener("change", syncParishes);
  syncMunicipalities();
}

function selectIsland(name) {
  state.level = "island";
  state.selectedIsland = name;
  document.getElementById("filter-island").value = name;
  document.getElementById("filter-municipality").value = "";
  document.getElementById("filter-parish").value = "";
  state.filters = readFilters();
  updateGeoFilterOptions();
  renderMap();
  renderList();
}

function selectMunicipality(name) {
  state.level = "municipality";
  state.selectedMunicipality = name;
  document.getElementById("filter-municipality").value = name;
  document.getElementById("filter-parish").value = "";
  state.filters = readFilters();
  updateGeoFilterOptions();
  renderMap();
  renderList();
}

function selectParish(name) {
  state.level = "parish";
  state.selectedParish = name;
  document.getElementById("filter-parish").value = name;
  state.filters = readFilters();
  renderMap();
  renderList();
}

function goBackLevel() {
  document.getElementById("details-panel").hidden = true;
  if (state.level === "parish") {
    state.level = "municipality";
    state.selectedParish = "";
    document.getElementById("filter-parish").value = "";
  } else if (state.level === "municipality") {
    state.level = "island";
    state.selectedMunicipality = "";
    document.getElementById("filter-municipality").value = "";
  } else if (state.level === "island") {
    state.level = "archipelago";
    state.selectedIsland = "";
    document.getElementById("filter-island").value = "";
  }
  state.filters = readFilters();
  updateGeoFilterOptions();
  renderMap();
  renderList();
}

function categorySymbol(type) {
  if (type.includes("Piscina") || type.includes("Natação")) return "≋";
  if (type.includes("Trilho") || type.includes("Caminhada")) return "⌁";
  if (type.includes("Ginásio") || type.includes("Musculação")) return "◆";
  if (type.includes("Futebol")) return "●";
  if (type.includes("Parque")) return "✚";
  return "•";
}

function statusLabel(status) {
  const normalized = status.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\s+/g, "-");
  return `<span class="status status-${normalized}">${escapeHtml(status)}</span>`;
}

function statCard(label, value) {
  return `<article class="stat-card"><span>${escapeHtml(label)}</span><strong>${value}</strong></article>`;
}

function tableWrap(html) {
  return `<div class="admin-table-wrap">${html}</div>`;
}

function unique(items) {
  return [...new Set(items.filter(Boolean))].sort((a, b) => a.localeCompare(b, "pt-PT"));
}

function splitText(value) {
  return String(value || "").split(/,|\n/).map((item) => item.trim()).filter(Boolean);
}

function daysSince(date) {
  if (!date) return 9999;
  return Math.floor((Date.now() - new Date(date).getTime()) / 86400000);
}

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function toast(message) {
  const template = document.getElementById("toast-template");
  const node = template.content.firstElementChild.cloneNode(true);
  node.textContent = message;
  document.getElementById("toast-region").appendChild(node);
  setTimeout(() => node.remove(), 4200);
}

document.addEventListener("DOMContentLoaded", init);
