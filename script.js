/* =====================================================================
   PROJETOS
   ---------------------------------------------------------------------
   Para adicionar um novo projeto, copie um dos objetos abaixo, cole no
   final do array (lembre da vírgula entre eles) e edite os campos:

   {
     nome: "Nome do projeto",
     descricao: "Descrição curta (1–2 frases).",
     imagem: "img/meu-print.png",    // caminho para um print; deixe "" para usar o placeholder
     icone: "img/meu-icone.png",     // opcional: ícone do projeto, aparece no centro do placeholder
     cores: ["#7c5cff", "#22d3ee"],  // gradiente do placeholder (usado quando não há imagem)
     tags: ["HTML", "CSS", "JS"],    // tecnologias — edite livremente
     repositorio: "https://github.com/gabrielpires330dev/...",
     download: "https://...",        // opcional: link de download (ex.: .../releases/latest); omita para não ter o botão
     demo: "https://...",            // "" esconde o botão; "#" mostra o botão desativado
     video: "ID_DO_YOUTUBE"          // opcional: o trecho depois de youtu.be/ — o vídeo toca no cartão
   },

   Os cartões são gerados automaticamente — não precisa mexer no HTML.
   ===================================================================== */
const projetos = [
  {
    nome: "Meu Hub",
    descricao: "Site pessoal com fluxo de caixa, investimentos, hábitos e agenda de séries.",
    imagem: "",
    icone: "img/meu-hub.png",
    cores: ["#1a0730", "#820ad1"],
    tags: ["HTML", "CSS", "JavaScript", "Supabase"],
    repositorio: "https://github.com/gabrielpires330dev/meu-hub", // privado por enquanto
    demo: "https://meuhub360.vercel.app/?demo", // modo demonstração, com dados fictícios
  },
  {
    nome: "Penta Capture",
    descricao: "Gravador de partidas e highlights de League of Legends.",
    imagem: "",
    cores: ["#f43f5e", "#f59e0b"],
    tags: ["Rust", "Tauri", "React", "FFmpeg", "League Client API"],
    repositorio: "https://github.com/gabrielpires330dev/PentaCapture",
    download: "https://github.com/gabrielpires330dev/PentaCapture/releases/latest",
    demo: "https://youtu.be/9GGYv5LOYSs",
    video: "9GGYv5LOYSs", // ID do YouTube: toca dentro do cartão
  },
];

/* ===== Renderização dos cartões ===== */
function iniciais(nome) {
  return nome.split(/\s+/).map((p) => p[0]).join("").slice(0, 2).toUpperCase();
}

function criarCartao(p) {
  const card = document.createElement("article");
  card.className = "card reveal";

  // Vídeo: mostra a capa do YouTube e só carrega o player ao clicar (página mais leve)
  const media = p.video
    ? `<button class="video" data-id="${p.video}" aria-label="Assistir à demo de ${p.nome}">
         <img src="https://i.ytimg.com/vi/${p.video}/hqdefault.jpg" alt="" loading="lazy" />
         <span class="video__play" aria-hidden="true"></span>
       </button>`
    : p.imagem
    ? `<img src="${p.imagem}" alt="Print do projeto ${p.nome}" loading="lazy" />`
    : `<div class="placeholder" style="--c1:${p.cores?.[0] || "#7c5cff"};--c2:${p.cores?.[1] || "#22d3ee"}">${p.icone ? `<img class="placeholder__icon" src="${p.icone}" alt="Ícone do ${p.nome}" loading="lazy" />` : iniciais(p.nome)}</div>`;

  // Links ainda não preenchidos ("#" ou "") viram um botão desativado em vez de voltar ao topo
  const botao = (url, texto, estilo) =>
    url && url !== "#"
      ? `<a class="btn ${estilo} btn--sm" href="${url}" target="_blank" rel="noopener">${texto}</a>`
      : `<span class="btn ${estilo} btn--sm btn--disabled" title="Em breve" aria-disabled="true">${texto}</span>`;

  card.innerHTML = `
    <div class="card__media">${media}</div>
    <div class="card__body">
      <h3 class="card__title">${p.nome}</h3>
      <p class="card__desc">${p.descricao}</p>
      <ul class="tags">${p.tags.map((t) => `<li>${t}</li>`).join("")}</ul>
      <div class="card__actions">
        ${botao(p.repositorio, "Repositório", "btn--ghost")}
        ${p.download ? botao(p.download, "Baixar", "btn--ghost") : ""}
        ${p.demo === "" ? "" : botao(p.demo, "Ver demo", "btn--primary")}
      </div>
    </div>`;
  return card;
}

const grid = document.getElementById("projects-grid");
projetos.forEach((p, i) => {
  const card = criarCartao(p);
  card.style.transitionDelay = `${i * 0.1}s`;
  grid.appendChild(card);
});

/* ===== Player de vídeo nos cartões ===== */
grid.addEventListener("click", (e) => {
  const btn = e.target.closest(".video");
  if (!btn) return;
  const iframe = document.createElement("iframe");
  iframe.src = `https://www.youtube-nocookie.com/embed/${btn.dataset.id}?autoplay=1&rel=0`;
  iframe.title = btn.getAttribute("aria-label");
  iframe.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
  iframe.allowFullscreen = true;
  btn.replaceWith(iframe);
});

/* ===== Animação ao rolar ===== */
const observer = new IntersectionObserver(
  (entries) => entries.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add("visible"); observer.unobserve(e.target); }
  }),
  { threshold: 0.15 }
);
document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

/* ===== Navegação ===== */
const nav = document.querySelector(".nav");
const toggle = document.querySelector(".nav__toggle");
toggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded", open);
});
document.querySelectorAll(".nav__links a").forEach((a) =>
  a.addEventListener("click", () => nav.classList.remove("open"))
);
window.addEventListener("scroll", () => nav.classList.toggle("scrolled", window.scrollY > 10), { passive: true });

document.getElementById("year").textContent = new Date().getFullYear();
