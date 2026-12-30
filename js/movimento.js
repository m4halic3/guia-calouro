/* Animações de rolagem e de mouse (GSAP, ScrollTrigger e Lenis).
   Sem as bibliotecas, ou com movimento reduzido, o site funciona normalmente. */
const Movimento = (() => {
  const temLibs = Boolean(window.gsap && window.ScrollTrigger);
  const mouse = matchMedia("(hover: hover) and (pointer: fine)");
  const secoes = $$("main > section");
  const blocos = $$(".trilha i");
  let lenis = null, contexto = null, limpezas = [];

  /* Progresso e seção atual: são informação, então valem sempre */
  let pedido = 0;
  function lerRolagem() {
    pedido = 0;
    const linha = innerHeight * .45;
    const fim = scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
    let atual = 0;
    secoes.forEach((s, i) => {
      const r = s.getBoundingClientRect();
      if (r.top <= linha) atual = i;
      if (i) blocos[i - 1].style.setProperty("--p", fim ? 1 : Math.min(1, Math.max(0, (linha - r.top) / r.height)));
    });
    if (fim) atual = secoes.length - 1;
    $$("#menu a").forEach(a => {
      if (a.hash === "#" + secoes[atual].id) a.setAttribute("aria-current", "true");
      else a.removeAttribute("aria-current");
    });
  }
  const agendar = () => { pedido ||= requestAnimationFrame(lerRolagem); };
  addEventListener("scroll", agendar, { passive: true });
  addEventListener("resize", agendar);

  /* Links internos: rolagem suave e foco no destino */
  document.addEventListener("click", e => {
    const link = e.target.closest('a[href^="#"]');
    if (!link || !lenis || e.ctrlKey || e.metaKey || e.shiftKey) return;
    const alvo = document.getElementById(link.hash.slice(1));
    if (!alvo) return;
    e.preventDefault();
    if (location.hash !== link.hash) history.pushState(null, "", link.hash);
    alvo.setAttribute("tabindex", "-1");
    alvo.focus({ preventScroll: true });
    /* O Lenis já considera o scroll-padding-top do CSS */
    lenis.scrollTo(alvo, { duration: 1.1 });
  });

  function rolagemSuave() {
    if (!window.Lenis) return;
    lenis = new Lenis({ lerp: .12, prevent: n => Boolean(n.closest?.("dialog, #menu, [vw]")) });
    lenis.on("scroll", ScrollTrigger.update);
    const quadro = t => lenis?.raf(t * 1000);
    gsap.ticker.add(quadro);
    gsap.ticker.lagSmoothing(0);
    limpezas.push(() => { gsap.ticker.remove(quadro); lenis.destroy(); lenis = null; });
  }

  function animarRolagem() {
    /* Abertura */
    gsap.from(".hero__texto > *", { y: 28, opacity: 0, duration: .7, stagger: .08, ease: "power3.out", clearProps: "all" });
    /* As peças da colagem são "coladas" uma a uma e se separam ao rolar, conforme a profundidade */
    const pecas = $$(".colagem [data-prof]");
    gsap.from(pecas, { scale: 1.25, rotation: i => (i % 2 ? 10 : -10), opacity: 0, duration: .5, stagger: .1, delay: .15, ease: "power3.out" });
    pecas.forEach(p => gsap.to(p, {
      yPercent: -p.dataset.prof * .7, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true }
    }));
    $$(".recortado").forEach(n => gsap.from(n, {
      scale: 1.12, rotation: -7, opacity: 0, duration: .55, ease: "power3.out", scrollTrigger: { trigger: n, start: "top 85%", once: true }
    }));

    /* Títulos: o número gira para o lugar */
    $$("section > h2 span").forEach(n => gsap.from(n, {
      scale: 0, rotation: -90, duration: .6, ease: "back.out(2)", scrollTrigger: { trigger: n.parentElement, start: "top 88%", once: true }
    }));

    /* Linha do tempo desenhada conforme a rolagem */
    gsap.fromTo(".linha-tempo", { "--tracado": 0 }, {
      "--tracado": 1, ease: "none", scrollTrigger: { trigger: ".linha-tempo", start: "top 80%", end: "bottom 55%", scrub: true }
    });

    gsap.from(".pizza", { scale: .6, rotation: -50, opacity: 0, duration: .8, ease: "back.out(1.4)", scrollTrigger: { trigger: ".pizza", start: "top 85%", once: true } });

    /* Itens aparecem em sequência. O que já está na tela não some. */
    const itens = $$(".linha-tempo li, .passos li, .dia, .cartao, .caderno, .aviso, .matriz > details, .lista, #regras > details, #dicas > details, .dicas li")
      .filter(n => n.getBoundingClientRect().top > innerHeight);
    gsap.set(itens, { opacity: 0, y: 32 });
    ScrollTrigger.batch(itens, {
      start: "top 92%", once: true,
      onEnter: lote => gsap.to(lote, { opacity: 1, y: 0, duration: .55, stagger: .06, ease: "power2.out", overwrite: true, clearProps: "opacity,transform" })
    });
    /* Quem navega por teclado nunca foca algo invisível */
    const mostrar = e => {
      const item = itens.find(n => n.contains(e.target));
      if (item) { gsap.killTweensOf(item); gsap.set(item, { clearProps: "opacity,transform" }); }
    };
    document.addEventListener("focusin", mostrar);
    limpezas.push(() => document.removeEventListener("focusin", mostrar));
  }

  function animarMouse() {
    if (!mouse.matches) return;
    const ouvir = (alvo, tipo, fn) => { alvo.addEventListener(tipo, fn, { passive: true }); limpezas.push(() => alvo.removeEventListener(tipo, fn)); };

    /* Rastro com as peças do "i" da logo */
    const pecas = [0, 1, 2, 3, 4].map(i => el("span", { class: "rastro" + (i ? "" : " rastro--ponto"), "aria-hidden": "true" }));
    document.body.append(...pecas);
    limpezas.push(() => pecas.forEach(p => p.remove()));
    const mover = pecas.map((p, i) => ({
      x: gsap.quickTo(p, "x", { duration: .18 + i * .09, ease: "power3" }),
      y: gsap.quickTo(p, "y", { duration: .18 + i * .09, ease: "power3" })
    }));
    let clicavel = false, visivel = false, x = 0, y = 0;
    /* Em algo clicável, as peças se empilham e formam o "i" ao lado do cursor */
    const posicionar = () => mover.forEach((m, i) => {
      m.x(clicavel ? x + 26 : x + 14);
      m.y(clicavel ? y - 20 + i * 11 : y + 16);
    });
    const esconder = () => { visivel = false; gsap.to(pecas, { opacity: 0, duration: .3, overwrite: "auto" }); };
    const parado = gsap.delayedCall(.7, esconder).pause();
    limpezas.push(() => parado.kill());

    ouvir(document, "pointermove", e => {
      if (e.pointerType === "touch") return;
      x = e.clientX; y = e.clientY;
      clicavel = Boolean(e.target.closest?.("a, button, summary, label, select, input"));
      if (!visivel) { visivel = true; gsap.to(pecas, { opacity: i => .95 - i * .12, duration: .2, overwrite: "auto" }); }
      posicionar();
      parado.restart(true);

      const cartao = e.target.closest?.(".cartao, .contato, button.aula");
      if (cartao) {
        const r = cartao.getBoundingClientRect();
        cartao.style.setProperty("--mx", x - r.left + "px");
        cartao.style.setProperty("--my", y - r.top + "px");
      }
    });
    ouvir(document.documentElement, "pointerleave", esconder);
    ouvir(document, "pointerdown", () => gsap.fromTo(pecas, { scale: 1.7 }, { scale: 1, duration: .4, stagger: .03, ease: "back.out(3)" }));

    /* As camadas da colagem se deslocam com o mouse, como papéis em alturas diferentes */
    const hero = $(".hero");
    const camadas = $$(".colagem [data-prof]").map(p => ({
      prof: +p.dataset.prof,
      x: gsap.quickTo(p, "x", { duration: .7, ease: "power2" }),
      y: gsap.quickTo(p, "y", { duration: .7, ease: "power2" })
    }));
    const deslocar = (dx, dy) => camadas.forEach(c => { c.x(dx * c.prof); c.y(dy * c.prof); });
    ouvir(hero, "pointermove", e => {
      const r = hero.getBoundingClientRect();
      deslocar(.5 - (e.clientX - r.left) / r.width, .5 - (e.clientY - r.top) / r.height);
    });
    ouvir(hero, "pointerleave", () => deslocar(0, 0));

    /* Botões principais atraídos pelo mouse */
    $$(".acoes .btn").forEach(b => {
      ouvir(b, "pointermove", e => {
        const r = b.getBoundingClientRect();
        gsap.to(b, { x: (e.clientX - r.left - r.width / 2) * .22, y: (e.clientY - r.top - r.height / 2) * .3, duration: .3, overwrite: "auto" });
      });
      ouvir(b, "pointerleave", () => gsap.to(b, { x: 0, y: 0, duration: .6, ease: "elastic.out(1, .4)", overwrite: "auto" }));
    });
  }

  function ligar() {
    if (contexto || !temLibs) return;
    gsap.registerPlugin(ScrollTrigger);
    contexto = gsap.context(() => { rolagemSuave(); animarRolagem(); animarMouse(); });
  }
  function desligar() {
    limpezas.forEach(f => f());
    limpezas = [];
    contexto?.revert();
    contexto = null;
  }
  /* Entrada de conteúdo recém-criado, como ao trocar de semestre */
  function entrada(nos) {
    if (contexto) gsap.from(nos, { y: 16, opacity: 0, duration: .35, stagger: .04, ease: "power2.out", clearProps: "opacity,transform" });
  }

  const aplicar = p => (p.movimento ? desligar() : ligar());
  document.addEventListener("preferencias", e => aplicar(e.detail));
  aplicar(Preferencias.atual());
  lerRolagem();

  /* A página muda de altura (busca, detalhes abertos): recalcula as posições */
  let espera;
  new ResizeObserver(() => {
    clearTimeout(espera);
    espera = setTimeout(() => { agendar(); if (contexto) ScrollTrigger.refresh(); }, 200);
  }).observe($("main"));

  return { entrada };
})();
