/* Carregado no <head>, antes da página aparecer, para não piscar com o tema errado. */
const store = {
  get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} }
};

const Preferencias = (() => {
  const raiz = document.documentElement;
  const consulta = {
    escuro: matchMedia("(prefers-color-scheme: dark)"),
    reduzido: matchMedia("(prefers-reduced-motion: reduce)"),
    contraste: matchMedia("(prefers-contrast: more)")
  };
  let prefs = store.get("preferencias", {});

  /* Sem escolha salva, vale a configuração do sistema. */
  const atual = () => ({
    tema: prefs.tema ?? (consulta.escuro.matches ? "escuro" : "claro"),
    texto: prefs.texto ?? "100",
    contraste: prefs.contraste ?? consulta.contraste.matches,
    espaco: prefs.espaco ?? false,
    links: prefs.links ?? false,
    movimento: prefs.movimento ?? consulta.reduzido.matches, /* true = reduzir */
    libras: prefs.libras ?? false
  });

  function aplicar() {
    const p = atual();
    raiz.dataset.tema = p.tema;
    raiz.dataset.texto = p.texto;
    raiz.dataset.contraste = p.contraste ? "alto" : "normal";
    raiz.dataset.espaco = p.espaco ? "amplo" : "normal";
    raiz.dataset.links = p.links ? "sublinhados" : "normal";
    raiz.dataset.movimento = p.movimento ? "reduzido" : "normal";
    document.dispatchEvent(new CustomEvent("preferencias", { detail: p }));
  }
  const definir = (nome, valor) => { prefs = { ...prefs, [nome]: valor }; store.set("preferencias", prefs); aplicar(); };
  const restaurar = () => { prefs = {}; store.set("preferencias", prefs); aplicar(); };

  Object.values(consulta).forEach(c => c.addEventListener("change", aplicar));
  aplicar();
  return { atual, definir, restaurar };
})();
