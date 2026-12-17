/*
  MARINELLA — CATÁLOGO EDITÁVEL
  1) Troque o número abaixo pelo WhatsApp da loja com código do país e DDD.
     Exemplo de formato: 5511999999999 (somente números, sem +, espaços ou traços).
  2) Edite a lista products para adicionar/alterar produtos.
  3) Para fotos próprias, coloque os arquivos na pasta assets e use image: "assets/nome-da-foto.jpg".
*/
const WHATSAPP_NUMBER = "5514997865238"; // WhatsApp oficial da Marinella

const products = [
  {
    name: "Conjunto Delicadeza",
    category: "Conjuntos",
    description: "Um conjunto pensado para unir beleza e conforto no dia a dia.",
    colors: "Rosa · Preto · Off-white",
    sizes: "P · M · G",
    price: "Consulte o valor",
    tag: "Destaque",
    image: "",
    demo: true
  },
  {
    name: "Sutiã Essencial",
    category: "Sutiãs",
    description: "Uma peça versátil para acompanhar seus momentos.",
    colors: "Preto · Nude",
    sizes: "40 · 42 · 44",
    price: "Consulte o valor",
    tag: "Novidade",
    image: "",
    demo: true
  },
  {
    name: "Calcinha Serena",
    category: "Calcinhas",
    description: "Toque suave e modelagem confortável.",
    colors: "Rosa · Nude · Vinho",
    sizes: "P · M · G · GG",
    price: "Consulte o valor",
    tag: "Escolha Marinella",
    image: "",
    demo: true
  }
];

const grid = document.querySelector("#product-grid");
const search = document.querySelector("#search");
let activeFilter = "Todos";

function whatsappUrl(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
function configureWhatsAppLinks() {
  const msg = "Olá! Gostaria de conhecer o catálogo da MARINELLA.";
  ["#general-whatsapp", "#footer-whatsapp", "#floating-whatsapp"].forEach(selector => {
    const link = document.querySelector(selector);
    link.href = whatsappUrl(msg);
    link.addEventListener("click", event => {
      if (WHATSAPP_NUMBER === "5500000000000") {
        event.preventDefault();
        alert("Para ativar o atendimento, informe o número oficial do WhatsApp no arquivo script.js.");
      }
    });
  });
}
function renderProducts() {
  const term = search.value.trim().toLocaleLowerCase("pt-BR");
  const visible = products.filter(p => {
    const matchesFilter = activeFilter === "Todos" || p.category === activeFilter;
    const matchesSearch = [p.name, p.description, p.category, p.colors].join(" ").toLocaleLowerCase("pt-BR").includes(term);
    return matchesFilter && matchesSearch;
  });
  grid.innerHTML = "";
  if (!visible.length) {
    grid.innerHTML = '<div class="empty-state">Não encontramos produtos com essa busca.</div>';
    return;
  }
  visible.forEach(product => {
    const card = document.createElement("article");
    card.className = "product-card";
    const photo = product.image
      ? `<img src="${escapeHtml(product.image)}" alt="${escapeHtml(product.name)}" loading="lazy" onerror="this.parentElement.innerHTML='<div class=&quot;photo-placeholder&quot;><span>M</span><small>FOTO DO PRODUTO</small></div>'">`
      : '<div class="photo-placeholder"><span>M</span><small>FOTO DO PRODUTO</small></div>';
    const message = `Olá! Tenho interesse no produto ${product.name} da MARINELLA. Poderia me passar mais informações?`;
    card.innerHTML = `
      <div class="product-photo">${photo}<span class="product-tag">${escapeHtml(product.tag || "Marinella")}</span></div>
      <div class="product-info">
        <span class="product-category">${escapeHtml(product.category)}</span>
        <h3>${escapeHtml(product.name)}</h3>
        <p class="product-description">${escapeHtml(product.description)}</p>
        <p class="product-meta"><strong>Cores:</strong> ${escapeHtml(product.colors)}<br><strong>Tamanhos:</strong> ${escapeHtml(product.sizes)}</p>
        <div class="product-price">${escapeHtml(product.price)}</div>
        <a class="interest-button" href="${whatsappUrl(message)}" target="_blank" rel="noopener noreferrer">Tenho interesse <span>↗</span></a>
      </div>`;
    const button = card.querySelector(".interest-button");
    button.addEventListener("click", event => {
      if (WHATSAPP_NUMBER === "5500000000000") {
        event.preventDefault();
        alert("Para ativar os pedidos, informe o número oficial do WhatsApp no arquivo script.js.");
      }
    });
    grid.appendChild(card);
  });
}
function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
  }[char]));
}
document.querySelectorAll(".filter-chip").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".filter-chip").forEach(b => b.classList.remove("active"));
    button.classList.add("active");
    activeFilter = button.dataset.filter;
    renderProducts();
  });
});
search.addEventListener("input", renderProducts);
const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".main-nav");
menuToggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.textContent = open ? "×" : "☰";
});
nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
  nav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.textContent = "☰";
}));
document.querySelector("#year").textContent = new Date().getFullYear();
configureWhatsAppLinks();
renderProducts();
