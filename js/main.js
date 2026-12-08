/* =========================================================
   NoxAtrum — landing page
   Configure aqui os canais de contato antes de publicar.
   ========================================================= */
const CONFIG = {
  // E-mail que recebe as solicitações (usado se formEndpoint estiver vazio)
  email: "noxatrumtechnologies@gmail.com",
  // Opcional: endpoint de formulário (ex.: Formspree "https://formspree.io/f/xxxxxxx")
  formEndpoint: "",
  // Opcional: WhatsApp com DDI+DDD, só números (ex.: "5511999999999"). Vazio = não usa.
  whatsapp: ""
};

(() => {
  "use strict";
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Menu mobile ---------- */
  const nav = $("#nav"), toggle = $("#navToggle");
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
  });
  $$("#nav a").forEach(a => a.addEventListener("click", () => {
    nav.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
  }));

  /* ---------- Reveal on scroll ---------- */
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
  $$(".reveal").forEach(el => io.observe(el));

  const board = $(".board");
  if (board) {
    new IntersectionObserver((en, ob) => {
      if (en[0].isIntersecting) { board.classList.add("in"); ob.disconnect(); }
    }, { threshold: 0.3 }).observe(board);
  }

  /* ---------- Totem ilustrativo ---------- */
  const tilesEl = $("#tiles");
  const states = ["ok", "part", "off"];
  const initial = ["part","part","ok","part", "off","ok","part","part", "off","off","part","off", "off"];
  const caps = [2,1,2,1, 1,2,1,1, 2,1,1,2, 1];
  const tiles = initial.map((st, i) => {
    const t = document.createElement("div");
    t.className = "tile " + st;
    t.dataset.cap = caps[i];
    t.innerHTML = `<small>POSTO ${String(i + 1).padStart(2, "0")}</small><b></b>`;
    tilesEl.appendChild(t);
    return t;
  });
  const paint = (t) => {
    const cap = +t.dataset.cap;
    const now = t.classList.contains("ok") ? cap : t.classList.contains("part") ? Math.max(1, cap - 1) : 0;
    $("b", t).textContent = `${now}/${cap}`;
  };
  tiles.forEach(paint);
  if (!reduce) {
    setInterval(() => {
      const t = tiles[Math.floor(Math.random() * tiles.length)];
      const next = states[Math.floor(Math.random() * states.length)];
      t.classList.remove(...states); t.classList.add(next); paint(t);
    }, 2200);
  }

  /* ---------- Relógio do totem ---------- */
  const clock = $("#clock");
  const tick = () => { clock.textContent = new Date().toLocaleTimeString("pt-BR", { hour12: false }); };
  tick(); setInterval(tick, 1000);

  /* ---------- Simulador de retorno ---------- */
  const fmt = (n, d = 1) => n.toLocaleString("pt-BR", { minimumFractionDigits: d, maximumFractionDigits: d });
  const money = (n) => n.toLocaleString("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 });
  const calc = () => {
    const ops = Math.max(0, +$("#cOps").value || 0);
    const min = Math.max(0, +$("#cMin").value || 0);
    const days = Math.max(0, +$("#cDays").value || 0);
    const cost = Math.max(0, +$("#cCost").value || 0);
    const hDay = (ops * min) / 60;
    const hMonth = hDay * days;
    $("#oDay").textContent = fmt(hDay) + " h";
    $("#oMonth").textContent = fmt(hMonth) + " h";
    $("#oFte").textContent = fmt(hDay / 8);
    const box = $("#oMoneyBox");
    if (cost > 0) { box.hidden = false; $("#oYear").textContent = money(hMonth * 12 * cost); }
    else box.hidden = true;
  };
  $("#calc").addEventListener("input", calc);
  $("#calc").addEventListener("submit", e => e.preventDefault());
  calc();

  /* ---------- Formulário de contato ---------- */
  const form = $("#leadForm"), msg = $("#formMsg");
  const say = (text, cls) => { msg.textContent = text; msg.className = "form-msg " + (cls || ""); };

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(form).entries());
    if (!d.nome || !d.empresa || !/^\S+@\S+\.\S+$/.test(d.email || "") || !form.lgpd.checked) {
      say("Preencha nome, empresa, e-mail válido e aceite o contato (LGPD).", "err");
      return;
    }
    const resumo = [
      `Nome: ${d.nome}`, `Cargo: ${d.cargo || "-"}`, `Empresa: ${d.empresa}`,
      `Operadores: ${d.operadores || "-"}`, `E-mail: ${d.email}`, `Telefone: ${d.telefone || "-"}`,
      `Desafio: ${d.mensagem || "-"}`
    ].join("\n");

    if (CONFIG.formEndpoint) {
      try {
        const r = await fetch(CONFIG.formEndpoint, {
          method: "POST", headers: { "Accept": "application/json", "Content-Type": "application/json" },
          body: JSON.stringify(d)
        });
        if (!r.ok) throw new Error(r.status);
        form.reset(); say("Recebemos sua solicitação. Em breve entraremos em contato.", "ok");
      } catch (_) {
        say("Não foi possível enviar agora. Tente novamente ou escreva para " + CONFIG.email + ".", "err");
      }
      return;
    }
    const subject = encodeURIComponent("Demonstração DLE — " + d.empresa);
    const body = encodeURIComponent(resumo);
    window.location.href = `mailto:${CONFIG.email}?subject=${subject}&body=${body}`;
    say("Abrindo seu aplicativo de e-mail com a solicitação preenchida.", "ok");
  });

  /* ---------- Rodapé ---------- */
  $("#year").textContent = new Date().getFullYear();
})();

