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

