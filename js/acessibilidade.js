/* Tema, painel de acessibilidade, janelas e tradução em Libras */
const VLIBRAS = "https://vlibras.gov.br/app";

/* Janelas (dialog) */
$$("dialog").forEach(d => {
  d.addEventListener("click", e => { if (e.target === d || e.target.closest(".fechar")) d.close(); });
});

/* Tema */
function atualizarBotaoTema(tema) {
  const outro = tema === "escuro" ? "claro" : "escuro";
  const botao = $("#tema-btn");
  botao.setAttribute("aria-label", `Mudar para o tema ${outro}`);
  botao.title = `Tema ${outro}`;
  $("use", botao).setAttribute("href", outro === "claro" ? "#i-sol" : "#i-lua");
  $("meta[name=theme-color]").content = getComputedStyle(document.body).backgroundColor;
}

$("#tema-btn").addEventListener("click", e => {
  const { tema, movimento } = Preferencias.atual();
  const trocar = () => Preferencias.definir("tema", tema === "escuro" ? "claro" : "escuro");
  if (movimento || !document.startViewTransition) return trocar();
  const r = e.currentTarget.getBoundingClientRect();
  const x = r.left + r.width / 2, y = r.top + r.height / 2;
  const raio = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
  document.startViewTransition(trocar).ready.then(() =>
    document.documentElement.animate(
      { clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${raio}px at ${x}px ${y}px)`] },
      { duration: 450, easing: "ease-out", pseudoElement: "::view-transition-new(root)" })
  ).catch(() => {});
});

/* Painel */
$("#acesso-btn").addEventListener("click", () => $("#painel-acesso").showModal());
$$("#painel-acesso [data-pref]").forEach(c => c.addEventListener("change", () =>
  Preferencias.definir(c.dataset.pref, c.type === "checkbox" ? c.checked : c.value)));
$("#acesso-restaurar").addEventListener("click", () => {
  Preferencias.restaurar();
  avisar("Configurações padrão restauradas");
});

/* VLibras: só é baixado quando a pessoa ativa */
let estadoLibras = "desligado";
function carregarScript(src) {
  return new Promise((ok, erro) => {
    const s = el("script", { src });
    s.onload = ok;
    s.onerror = () => { s.remove(); erro(); };
    document.head.append(s);
  });
}
async function alternarLibras(ligar) {
  const caixa = $("#vlibras");
  caixa.hidden = !ligar;
  if (!ligar || estadoLibras !== "desligado") return;
  estadoLibras = "carregando";
  try {
    await carregarScript(VLIBRAS + "/vlibras-plugin.js");
    const anterior = window.onload;
    new window.VLibras.Widget(VLIBRAS);
    /* O widget espera o onload da página, que já aconteceu. */
    if (document.readyState === "complete" && window.onload && window.onload !== anterior) window.onload(new Event("load"));
    estadoLibras = "ligado";
  } catch {
    estadoLibras = "desligado";
    Preferencias.definir("libras", false);
    avisar("Não foi possível carregar o VLibras. Verifique a conexão.");
  }
}

function refletirPreferencias(p) {
  atualizarBotaoTema(p.tema);
  $$("#painel-acesso [data-pref]").forEach(c => {
    if (c.type === "checkbox") c.checked = p[c.dataset.pref];
    else c.checked = c.value === p[c.dataset.pref];
  });
  alternarLibras(p.libras);
}
document.addEventListener("preferencias", e => refletirPreferencias(e.detail));
refletirPreferencias(Preferencias.atual());

/* Links que abrem em nova aba mostram um ícone e avisam o leitor de tela */
$$('a[target="_blank"]').forEach(a => a.append(...(a.matches(".mapa-link") ? [] : [icone("externo")]), el("span", { class: "so-leitor" }, " (abre em nova aba)")));

/* Menu fecha com Esc */
$(".topo").addEventListener("keydown", e => {
  if (e.key === "Escape" && $("#menu").classList.contains("aberto")) { alternarMenu(false); $("#menu-btn").focus(); }
});

/* Altura do topo: muda com o tamanho do texto e com o menu aberto */
new ResizeObserver(() => {
  if (!$("#menu").classList.contains("aberto"))
    document.documentElement.style.setProperty("--topo-h", $(".topo").offsetHeight + "px");
}).observe($(".topo"));
