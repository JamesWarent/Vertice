(() => {
  "use strict";
  const $ = s => document.querySelector(s);
  const $$ = s => [...document.querySelectorAll(s)];
  const paths = {
    search:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/>',
    branch:'<path d="M12 21V8m0 0-4 4m4-4 4 4M12 17c-5 0-7-3-7-7m0 0-3 3m3-3 3 3"/>',
    users:'<circle cx="9" cy="8" r="3"/><path d="M3 20v-2a6 6 0 0 1 12 0v2zM16 5a3 3 0 0 1 0 6m2 3a5 5 0 0 1 3 5v1"/>',
    user:'<circle cx="12" cy="7" r="3.5"/><path d="M4 21v-2a8 8 0 0 1 16 0v2"/>',
    mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/>',
    arrow:'<path d="M4 12h15m-6-6 6 6-6 6"/>',
    left:'<path d="m15 5-7 7 7 7"/>',right:'<path d="m9 5 7 7-7 7"/>',
    menu:'<path d="M3 6h18M3 12h18M3 18h18"/>',close:'<path d="m5 5 14 14M19 5 5 19"/>',
    play:'<path d="m7 3 14 9-14 9z" fill="currentColor" stroke="none"/>',
    eye:'<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    chat:'<path d="M4 4h16v12H9l-5 4z"/><path d="M8 10h.1m4 0h.1m4 0h.1"/>',
    chart:'<path d="M4 20V12m6 8V4m6 16V8m5 12v-5"/>',
    clock:'<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 3"/>',
    star:'<path d="m12 2 3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z"/>',
    gift:'<rect x="3" y="9" width="18" height="4" rx="1"/><path d="M5 13v8h14v-8M12 9v12m0-12C3 9 5 2 9 4c2 1 3 5 3 5zm0 0c9 0 7-7 3-5-2 1-3 5-3 5z"/>',
    link:'<path d="m10 14 4-4m-6 6-1 1a4 4 0 0 1-6-6l5-5a4 4 0 0 1 6 0m0 12a4 4 0 0 0 6 0l5-5a4 4 0 0 0-6-6l-1 1"/>'
  };
  const icon = name => '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">' + (paths[name] || "") + '</svg>';
  $$("[data-icon]").forEach(el => el.innerHTML = icon(el.dataset.icon));
  const data = VERTICE_DATA;
  const fmt = n => new Intl.NumberFormat("es", {maximumFractionDigits:1}).format(n);
  const compact = n => n >= 1000 ? fmt(n/1000) + " mil" : fmt(n);
  const toast = message => {
    const el = $("#toast"); el.textContent = message; el.classList.add("show");
    clearTimeout(toast.timer); toast.timer = setTimeout(() => el.classList.remove("show"), 3500);
  };
  const modal = $("#modal");
  function showModal(html) {
    $("#modal-content").innerHTML = html;
    if (!modal.open) modal.showModal();
  }
  $(".modal-close").addEventListener("click", () => modal.close());
  modal.addEventListener("click", e => {if(e.target === modal) modal.close();});
  $("#benefit-grid").innerHTML = data.benefits.map(b => '<article class="benefit"><div class="benefit-icon">' + icon(b.icon) + '</div><div><h3>' + b.name + '</h3><p>' + b.description + '</p></div></article>').join("");
  $("#rating-value").textContent = fmt(data.demo.rating) + "/5";
  $("#community-metrics").innerHTML = [
    ["eye",data.demo.views,"Visualizaciones"],["mail",data.demo.users,"Registros"],["chat",data.demo.comments,"Comentarios"]
  ].map(([i,n,l]) => '<div class="metric">' + icon(i) + '<div><strong>' + compact(n) + '</strong><small>' + l + '</small></div></div>').join("");
  let quote = 0;
  function renderQuote() {
    const q = data.demo.quotes[quote];
    const p = document.createElement("p"); p.textContent = "“" + q.text + "”";
    const author = document.createElement("div"); author.className = "quote-author"; author.textContent = q.name + " · testimonio de ejemplo";
    $("#quote-content").replaceChildren(p, author);
    $("#quote-count").textContent = (quote+1) + " / " + data.demo.quotes.length;
  }
  $("#quote-prev").onclick = () => {quote = (quote + data.demo.quotes.length - 1) % data.demo.quotes.length; renderQuote();};
  $("#quote-next").onclick = () => {quote = (quote + 1) % data.demo.quotes.length; renderQuote();};
  renderQuote();
  let category = "Todas";
  const categories = ["Todas", ...new Set(data.stories.map(s => s.category))];
  function renderCatalog() {
    $("#filters").innerHTML = categories.map(c => '<button class="filter" aria-pressed="' + (c === category) + '" data-category="' + c + '">' + c + '</button>').join("");
    $("#catalog-grid").innerHTML = data.stories.map((s,i) => ({s,i})).filter(({s}) => category === "Todas" || s.category === category).map(({s,i}) =>
      '<article class="story"><div class="story-art"><img loading="lazy" src="assets/' + s.image + '" alt=""><span class="tag ' + (s.status === "EN VIVO" ? "live" : "") + '">' + s.status + '</span></div>' +
      '<div class="story-body"><div class="category">' + s.genre + '</div><h3>' + s.title + '</h3><p>' + s.description + '</p>' +
      '<div class="story-meta"><span>' + icon("eye") + ' ' + compact(s.views) + '</span><span>' + icon("clock") + ' ' + s.duration + ' min</span></div>' +
      '<button class="button ghost" data-story="' + i + '">' + icon("play") + ' Explorar historia</button></div></article>').join("");
  }
  $("#filters").addEventListener("click", e => {
    const b = e.target.closest("[data-category]"); if (!b) return;
    category = b.dataset.category; renderCatalog(); $('[data-category="' + category + '"]').focus();
  });
  $("#all-catalog").onclick = () => {category = "Todas"; renderCatalog(); $("#catalogo").scrollIntoView(); toast("Se muestran todas las historias.");};
  $("#catalog-grid").addEventListener("click", e => {
    const b = e.target.closest("[data-story]"); if (!b) return;
    const s = data.stories[Number(b.dataset.story)];
    showModal('<img class="modal-art" src="assets/' + s.image + '" alt=""><div class="eyebrow">' + s.category + ' · ' + s.duration + ' min</div><h2 id="modal-title">' + s.title + '</h2><p>' + s.description + '</p><p>Vista previa de demostración. La historia completa estará disponible cuando se publique la plataforma.</p><button class="button primary" id="story-join">Registrarme</button>');
    $("#story-join").onclick = goRegister;
  });
  renderCatalog();
  const stats = [
    ["eye",data.demo.views,"Visualizaciones"],["mail",data.demo.users,"Registrados"],
    ["users",data.demo.active,"Participando ahora"],["chat",data.demo.comments,"Comentarios"],
    ["branch",data.demo.decisions,"Decisiones"]
  ];
  $("#stat-grid").innerHTML = stats.map(([i,n,l]) => '<div class="stat">' + icon(i) + '<strong>' + compact(n) + '</strong><small>' + l + '</small></div>').join("");
  $("#growth").textContent = "↑ Crecimiento de la comunidad: +" + fmt(data.demo.growth) + "% frente al periodo anterior · ejemplo";
  function drawChart() {
    const values = data.demo.dailyViews, w = 520, h = 190, left = 42, bottom = 160, top = 14, right = 510;
    const max = Math.ceil(Math.max(...values)/4000)*4000;
    const points = values.map((v,i) => [left + i*(right-left)/(values.length-1), bottom - v/max*(bottom-top)]);
    const line = points.map(([x,y],i) => (i ? "L" : "M") + x.toFixed(1) + " " + y.toFixed(1)).join(" ");
    const grid = Array.from({length:5},(_,i) => {
      const y = bottom - i*(bottom-top)/4;
      return '<line x1="' + left + '" x2="' + right + '" y1="' + y + '" y2="' + y + '" stroke="#30334b"/><text x="35" y="' + (y+4) + '" text-anchor="end" fill="#aeb0c7" font-size="10">' + (i ? fmt(max*i/4000) + "k" : "0") + '</text>';
    }).join("");
    $("#chart").innerHTML = '<svg viewBox="0 0 520 190" aria-hidden="true"><defs><linearGradient id="area" x1="0" x2="0" y1="0" y2="1"><stop stop-color="#994aff" stop-opacity=".55"/><stop offset="1" stop-color="#994aff" stop-opacity=".02"/></linearGradient></defs>' + grid +
      '<path d="' + line + ' L' + right + ' ' + bottom + ' L' + left + ' ' + bottom + 'Z" fill="url(#area)"/><path d="' + line + '" fill="none" stroke="#b15aff" stroke-width="3" stroke-linejoin="round"/>' +
      points.filter((_,i) => i%5===0 || i===29).map(([x,y]) => '<circle cx="' + x + '" cy="' + y + '" r="3" fill="#eee0ff" stroke="#a44bff" stroke-width="2"/>').join("") +
      '<g fill="#aeb0c7" font-size="10"><text x="42" y="181">Día 1</text><text x="192" y="181">Día 10</text><text x="351" y="181">Día 20</text><text x="477" y="181">Día 30</text></g></svg>';
  }
  drawChart();
  $("#rate-project").onclick = () => {
    let url;
    try {url = new URL(URL_CALIFICACION);} catch {toast("El formulario de calificación estará disponible próximamente."); return;}
    if (!["https:","http:"].includes(url.protocol)) {toast("El formulario de calificación estará disponible próximamente."); return;}
    window.open(url.href, "_blank", "noopener,noreferrer");
  };
  function goRegister() {if (modal.open) modal.close(); location.hash = "registro"; $("#name").focus({preventScroll:true});}
  $("#quick-form").addEventListener("submit", e => {
    e.preventDefault(); $("#email").value = $("#quick-email").value; goRegister();
    toast("Completa tu nombre para continuar el registro de demostración.");
  });
  $("#signup-form").addEventListener("submit", e => {
    e.preventDefault(); const name = $("#name").value.trim();
    if (!name) {$("#name").focus(); return;}
    e.target.reset(); toast("Registro de demostración completado. No se ha creado una cuenta real.");
  });
  $("#login").onclick = () => {
    showModal('<h2 id="modal-title">Iniciar sesión</h2><p>El acceso a cuentas estará disponible en una próxima versión. Puedes probar el registro de demostración.</p><button class="button primary" id="login-register">Ir al registro</button>');
    $("#login-register").onclick = goRegister;
  };
  const pageUrl = new URL(location.href); pageUrl.hash = ""; pageUrl.search = "";
  $("#share-url").value = pageUrl.href;
  $("#share-message").textContent = data.shareMessage;
  async function copyLink() {
    try {await navigator.clipboard.writeText(pageUrl.href); toast("Enlace copiado.");}
    catch {
      $("#share-url").focus(); $("#share-url").select();
      if (document.execCommand("copy")) toast("Enlace copiado.");
      else toast("Selecciona y copia el enlace del campo.");
    }
  }
  $("#copy-link").onclick = copyLink;
  const shareUrl = encodeURIComponent(pageUrl.href), shareText = encodeURIComponent(data.shareMessage);
  const socials = $("#share-socials");
  socials.innerHTML = '<a class="social-button" target="_blank" rel="noopener noreferrer" href="https://wa.me/?text=' + shareText + '%20' + shareUrl + '">WhatsApp ↗</a>' +
    '<a class="social-button" target="_blank" rel="noopener noreferrer" href="https://www.facebook.com/sharer/sharer.php?u=' + shareUrl + '">Facebook ↗</a><button class="social-button" id="instagram-share">Instagram</button>';
  $("#instagram-share").onclick = async () => {
    if (navigator.share) {
      try {await navigator.share({title:"VÉRTICE",text:data.shareMessage,url:pageUrl.href}); return;}
      catch (e) {if (e.name === "AbortError") return;}
    }
    await copyLink(); toast("Enlace listo para compartir en Instagram.");
  };
  $("#plans-grid").innerHTML = data.plans.map((p,i) => '<article class="plan ' + (i ? "premium" : "") + '"><div class="eyebrow">' + (i ? "EXPERIENCIA COMPLETA" : "PARA EMPEZAR") + '</div><h2>Plan ' + p.name + '</h2><div class="price">' + (p.price === null ? (i ? "Precio por definir" : "Sin coste") : p.price) + '</div><ul>' + p.features.map(f => '<li>' + f + '</li>').join("") + '</ul><button class="button ' + (i ? "primary" : "ghost") + '" data-plan="' + i + '">' + (i ? "Consultar Premium" : "Elegir gratuito") + '</button></article>').join("");
  $("#plans-grid").addEventListener("click", e => {
    const b = e.target.closest("[data-plan]"); if (!b) return;
    if (b.dataset.plan === "0") goRegister();
    else showModal('<h2 id="modal-title">Plan Premium</h2><p>El precio y la contratación estarán disponibles próximamente. No se realizan cobros en esta versión.</p><button class="button primary" id="premium-register">Ir al registro</button>'), $("#premium-register").onclick = goRegister;
  });
  const info = {
    terms:["Términos y condiciones","VÉRTICE es una experiencia de demostración. Los contenidos y las cifras de esta página son ejemplos. Los términos definitivos se publicarán antes del lanzamiento."],
    privacy:["Política de privacidad","Esta demostración no envía los datos del formulario a un servidor ni crea cuentas. La política definitiva estará disponible antes del lanzamiento."],
    help:["Ayuda","Explora el catálogo, utiliza los filtros para encontrar historias y consulta las estadísticas de demostración. El botón «Calificar proyecto» abre el formulario de opinión. El registro es una demostración y no crea cuentas reales."]
  };
  $$("[data-info]").forEach(b => b.onclick = () => {
    const [title,body] = info[b.dataset.info]; showModal('<h2 id="modal-title">' + title + '</h2><p>' + body + '</p>');
  });
  const menu = $(".menu-toggle"), nav = $("#navigation");
  function closeMenu() {nav.classList.remove("open"); menu.setAttribute("aria-expanded","false"); menu.setAttribute("aria-label","Abrir menú");}
  menu.onclick = () => {
    if (nav.classList.contains("open")) closeMenu();
    else {nav.classList.add("open"); menu.setAttribute("aria-expanded","true"); menu.setAttribute("aria-label","Cerrar menú");}
  };
  nav.addEventListener("click", e => {if(e.target.closest("a")) closeMenu();});
  document.addEventListener("keydown", e => {if(e.key === "Escape") closeMenu();});
  if ("IntersectionObserver" in window) {
    const links = $$("nav a");
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        links.forEach(a => {const active = a.hash === "#" + entry.target.id; a.classList.toggle("active", active); if(active) a.setAttribute("aria-current","location"); else a.removeAttribute("aria-current");});
      });
    }, {rootMargin:"-15% 0px -60% 0px"});
    links.forEach(a => {const section = $(a.hash); if(section) observer.observe(section);});
  }
})();
