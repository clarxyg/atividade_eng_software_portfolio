// Preenche o ano atual no cartucho e no rodapé
const ano = new Date().getFullYear();
document.getElementById("cartuchoAno").textContent = ano;
document.getElementById("rodapeAno").textContent = ano;

// Alterna entre blueprint (negativo) e whiteprint (positivo), com persistência
const temaBotao = document.getElementById("temaBotao");
const raiz = document.documentElement;

function aplicarTema(claro) {
  if (claro) {
    raiz.setAttribute("data-tema", "claro");
    temaBotao.textContent = "POS";
  } else {
    raiz.removeAttribute("data-tema");
    temaBotao.textContent = "NEG";
  }
}

aplicarTema(localStorage.getItem("tema") === "claro");

temaBotao.addEventListener("click", () => {
  const claro = raiz.getAttribute("data-tema") !== "claro";
  aplicarTema(claro);
  localStorage.setItem("tema", claro ? "claro" : "escuro");
});

// Menu responsivo (abre/fecha no mobile)
const menuBotao = document.getElementById("menuBotao");
const navLinks = document.getElementById("navLinks");

menuBotao.addEventListener("click", () => {
  const aberto = navLinks.classList.toggle("aberto");
  menuBotao.classList.toggle("aberto", aberto);
  menuBotao.setAttribute("aria-expanded", aberto);
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("aberto");
    menuBotao.classList.remove("aberto");
    menuBotao.setAttribute("aria-expanded", "false");
  });
});

// Destaca o link da prancha visível durante a rolagem
const pranchas = document.querySelectorAll("main section[id]");
const linksNav = document.querySelectorAll(".nav-links a");

const observador = new IntersectionObserver(
  (entradas) => {
    entradas.forEach((entrada) => {
      if (entrada.isIntersecting) {
        const id = entrada.target.getAttribute("id");
        linksNav.forEach((l) =>
          l.classList.toggle("ativo", l.getAttribute("href") === "#" + id)
        );
      }
    });
  },
  { rootMargin: "-40% 0px -55% 0px" }
);

pranchas.forEach((prancha) => observador.observe(prancha));

