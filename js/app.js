const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const norm = t => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

function el(tag, attrs = {}, ...filhos) {
  const n = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k === "class") n.className = v;
    else if (k.startsWith("on")) n.addEventListener(k.slice(2), v);
    else n.setAttribute(k, v);
  }
  n.append(...filhos.filter(f => f !== null && f !== undefined));
  return n;
}

function icone(nome) {
  const NS = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(NS, "svg"), use = document.createElementNS(NS, "use");
  svg.setAttribute("class", "icone");
  svg.setAttribute("aria-hidden", "true");
  use.setAttribute("href", "#i-" + nome);
  svg.append(use);
  return svg;
}

/* Recado rápido, também lido pelo leitor de tela. Com uma janela aberta, fica dentro dela. */
let recadoTempo;
function avisar(texto) {
  const r = $("#recado");
  ($("dialog[open]") || document.body).append(r);
  clearTimeout(recadoTempo);
  r.textContent = "";
  requestAnimationFrame(() => { r.textContent = texto; r.classList.add("visivel"); });
  recadoTempo = setTimeout(() => r.classList.remove("visivel"), 2600);
}

async function copiar(texto, mensagem) {
  try { await navigator.clipboard.writeText(texto); avisar(mensagem); }
  catch { avisar("Não foi possível copiar"); }
}

function avatar(p) {
  const partes = p.nome.replace("Prof. ", "").split(" ");
  const iniciais = (partes[0][0] + (partes.length > 1 ? partes.at(-1)[0] : "")).toUpperCase();
  const box = el("span", { class: "avatar" }, iniciais);
  if (p.foto) {
    const img = el("img", { src: "assets/fotos/" + p.foto, alt: "Foto de " + p.nome });
    img.addEventListener("load", () => box.replaceChildren(img));
  }
  return box;
}

function linhaEmail(email) {
  if (!email) return el("p", { class: "pendente" }, "E-mail institucional a confirmar com a coordenação");
  return el("div", { class: "email" },
    el("a", { href: "mailto:" + email }, email),
    el("button", { type: "button", class: "btn-copiar", "aria-label": "Copiar e-mail " + email, onclick: () => copiar(email, "E-mail copiado") },
      icone("copiar"), "Copiar"));
}

/* Horários */
function abrirDisciplina([nome, cod, chave], quando) {
  const p = PROFESSORES[chave];
  $("#modal-corpo").replaceChildren(
    avatar(p),
    el("h3", { id: "modal-titulo" }, p.nome),
    linhaEmail(p.email),
    el("p", { class: "modal-disc" }, nome + " · " + cod),
    el("p", {}, quando),
    PLANTAO[chave] ? el("p", { class: "plantao" }, "Plantão (ref. 1º sem. 2026): " + PLANTAO[chave]) : null
  );
  $("#modal").showModal();
}

function desenharHorario(sem) {
  const h = HORARIOS[sem];
  const grade = $("#grade");
  grade.replaceChildren(...DIAS.map((dia, d) => {
    const [a, b] = h.grade[d];
    const dobrada = a && a === b;
    const aulas = dobrada ? [[a, "18:50 – 22:25"]] : [[a, BLOCOS[0]], [b, BLOCOS[1]]];
    return el("div", { class: "dia" + (new Date().getDay() === d + 1 ? " dia--hoje" : "") },
      el("h3", {}, dia),
      ...aulas.map(([aula, hora]) => aula
        ? el("button", { type: "button", class: "aula" + (dobrada ? " aula--dobrada" : ""),
            onclick: () => abrirDisciplina(aula, `${dia}, ${hora} · ${h.sala}`) },
            el("small", {}, hora), el("strong", {}, aula[0]), el("span", {}, PROFESSORES[aula[2]].nome.split(" ").slice(0, 2).join(" ")),
            el("em", { class: "aula__acao" }, icone("toque"), "Ver detalhes"))
        : el("p", { class: "aula aula--vazia" }, "Sem aula presencial")));
  }));
  $("#sala").textContent = h.sala;
  $("#ead").replaceChildren(...h.ead.map(([nome, cod, prof, n]) =>
    el("button", { type: "button", class: "chip", onclick: () => abrirDisciplina([nome, cod, prof], `EaD · ${n} aulas semanais`) }, icone("toque"), "EaD · " + nome)));
  $$("[data-sem]").forEach(t => t.setAttribute("aria-pressed", t.dataset.sem === sem));
  store.set("semestre", sem);
}

/* Contatos */
function desenharContatos() {
  const termo = norm($("#busca").value.trim());
  const profs = Object.values(PROFESSORES)
    .filter(p => p.email && norm(p.nome + p.email).includes(termo));
  const setores = SETORES.filter(s => norm(s.join(" ")).includes(termo));
  $("#lista-profs").replaceChildren(...profs.map(p =>
    el("article", { class: "contato" }, avatar(p), el("div", {}, el("h4", {}, p.nome), linhaEmail(p.email)))));
  $("#lista-setores").replaceChildren(...setores.map(([grupo, setor, pessoa, email]) =>
    el("article", { class: "contato contato--setor" }, el("div", {},
      el("span", { class: "tag" }, grupo), el("h4", {}, setor), el("p", {}, pessoa), linhaEmail(email)))));
  $("#n-profs").textContent = profs.length;
  $("#n-setores").textContent = setores.length;
  /* Ao buscar, as listas com resultado se abrem sozinhas */
  $$("details.lista").forEach((d, i) => { if (termo) d.open = [profs, setores][i].length > 0; });
  const total = profs.length + setores.length;
  $("#busca-status").textContent = !total ? "Nenhum contato encontrado." : `${total} ${total === 1 ? "contato" : "contatos"} na lista`;
  $("#copiar-todos").onclick = () => copiar([...profs.map(p => p.email), ...setores.map(s => s[3])].join(", "), "E-mails copiados");
}

/* Matriz e pré-requisitos */
const porCodigo = Object.fromEntries(MATRIZ.flat().map(d => [d[0], d]));
function selecionar(cod) {
  const [, nome, , pre = []] = porCodigo[cod];
  const libera = MATRIZ.flat().filter(d => (d[3] || []).includes(cod)).map(d => d[0]);
  $$(".materia").forEach(b => {
    b.classList.toggle("is-ativa", b.dataset.cod === cod);
    b.setAttribute("aria-pressed", b.dataset.cod === cod);
    b.classList.toggle("is-pre", pre.includes(b.dataset.cod));
    b.classList.toggle("is-libera", libera.includes(b.dataset.cod));
  });
  const nomes = l => l.length ? l.map(c => porCodigo[c][1]).join(", ") : "nenhuma";
  $("#prereq").replaceChildren(el("strong", {}, nome),
    el("span", {}, "Precisa antes: " + nomes(pre)), el("span", {}, "É pré-requisito de: " + nomes(libera)));
}

function desenharMatriz() {
  /* Em telas largas a matriz aparece inteira; no celular, só o 1º semestre começa aberto */
  const larga = matchMedia("(min-width: 700px)").matches;
  $("#matriz").replaceChildren(...MATRIZ.map((lista, i) =>
    el("details", larga || i === 0 ? { open: "" } : {}, el("summary", {}, `${i + 1}º semestre`),
      ...lista.map(([cod, nome, aulas, , ead]) =>
        el("button", { type: "button", class: "materia", "data-cod": cod, "aria-pressed": "false", onclick: () => selecionar(cod) },
          el("span", {}, nome), el("small", {}, `${aulas} aulas/sem.${ead ? " · EaD" : ""}`))))));
}

/* Simulador */
function simular() {
  const nota = parseFloat($("#sim-nota").value);
  const faltas = parseInt($("#sim-faltas").value, 10);
  const limite = +$("#sim-aulas").value;
  const out = $("#sim-resultado");
  if (Number.isNaN(nota) || Number.isNaN(faltas) || nota < 0 || nota > 10 || faltas < 0) {
    out.dataset.estado = ""; out.textContent = "Preencha nota (0 a 10) e faltas."; return;
  }
  let estado, texto;
  if (faltas > limite) [estado, texto] = ["ruim", `Acima do limite de ${limite} faltas. Há risco de reprovação por frequência.`];
  else if (nota >= 6) [estado, texto] = ["bom", `Dentro dos critérios. Você ainda pode faltar ${limite - faltas} aula(s).`];
  else if (nota >= 4) [estado, texto] = ["atencao", "Faixa do Instrumento Final de Avaliação (IFA). É preciso tirar pelo menos 6,0 nele."];
  else [estado, texto] = ["ruim", "Nota abaixo de 4,0, sem direito ao IFA."];
  out.dataset.estado = estado; out.textContent = texto;
}

/* Checklist */
function iniciarChecklist() {
  const feitos = store.get("checklist", []);
  const caixas = $$("#checklist input");
  const atualizar = () => {
    const marcados = caixas.filter(c => c.checked).map(c => c.value);
    store.set("checklist", marcados);
    $("#progresso").value = marcados.length;
    $("#progresso-texto").textContent = `${marcados.length} de ${caixas.length} concluídos`;
    $("#carimbo").hidden = marcados.length < caixas.length;
  };
  $("#progresso").max = caixas.length;
  caixas.forEach(c => { c.checked = feitos.includes(c.value); c.addEventListener("change", atualizar); });
  atualizar();
}

/* Inicialização */
$$("[data-atualizado]").forEach(n => (n.textContent = ATUALIZADO));
$$("[data-sem]").forEach(b => b.addEventListener("click", () => {
  desenharHorario(b.dataset.sem);
  Movimento.entrada($$("#grade .aula, #ead .chip"));
}));
desenharHorario(["1", "3", "5"].includes(store.get("semestre")) ? store.get("semestre") : "1");
desenharContatos();
desenharMatriz();
iniciarChecklist();
$("#busca").addEventListener("input", desenharContatos);
$$("#simulador input, #simulador select").forEach(i => i.addEventListener("input", simular));

/* Menu */
function alternarMenu(aberto) {
  $("#menu").classList.toggle("aberto", aberto);
  $("#menu-btn").setAttribute("aria-expanded", aberto);
}
$("#menu-btn").addEventListener("click", () => alternarMenu(!$("#menu").classList.contains("aberto")));
$$("#menu a").forEach(a => a.addEventListener("click", () => alternarMenu(false)));
