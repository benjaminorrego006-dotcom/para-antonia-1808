
{
/* ===========================================================
   EDITA AQUÍ: todo lo personal de la página está en esta parte
   =========================================================== */

const INICIO = { anio: 2026, mes: 8, dia: 18 };

// Fotos de la historia: para agregar una, pon el número de mes aquí (ej. [1, 2])
// y guarda el archivo como img/mes-N.jpg (ej. img/mes-1.jpg).
const FOTOS = [1, 2, 3, 4, 5, 6];

// Galería: fotos img/gal-01.jpg ... gal-17.jpg. Horizontales (el resto son verticales):
const GAL_H = [3, 13, 14, 15, 16, 17];
const GALERIA = Array.from({ length: 17 }, (_, i) => ({
  src: `img/gal-${String(i + 1).padStart(2, "0")}.jpg`,
  alt: `Nosotros, recuerdo ${i + 1}`,
  h: GAL_H.includes(i + 1)
}));

const FRASES = [
  "Eres mi casualidad favorita.",
  "Contigo hasta los días grises tienen color.",
  "Si tuviera que elegir de nuevo, te elegiría a ti, mil veces.",
  "Tu sonrisa es mi lugar favorito del mundo.",
  "No sé qué hice para merecerte, pero no pienso soltarte.",
  "Eres la persona con la que quiero compartir todo, hasta el último pan.",
  "Me gustas más que ayer y menos que mañana.",
  "Cuando me abrazas, el mundo se queda en silencio.",
  "Eres mi pensamiento favorito antes de dormir.",
  "Tienes la manía de hacerme feliz sin darte cuenta.",
  "A tu lado, todo se siente como estar en casa.",
  "Eres lo más bonito que me ha pasado este año.",
  "Si me preguntan por mi persona favorita, tengo la respuesta lista: tú.",
  "Te quiero en mis días buenos, y todavía más en los malos.",
  "Contigo aprendí que la felicidad tiene nombre: Antonia."
];

const MESES = [
  { titulo: "El día que empezamos", texto: "El día en que mi vida cambió de color. Desde ahí, todos los caminos llevan a ti." },
  { titulo: "Nuestro primer mes", texto: "Un mes de risas, mensajes hasta tarde y la certeza de que esto era especial." },
  { titulo: "Dos meses", texto: "Ya no eras solo alguien que me gustaba. Eras mi persona favorita." },
  { titulo: "Tres meses", texto: "Tres meses aprendiendo de ti, de tus gestos y de tu forma de querer." },
  { titulo: "Cuatro meses", texto: "Cuatro meses y todavía me pongo nervioso cuando te veo llegar." },
  { titulo: "Cinco meses", texto: "Cinco meses y ninguna duda: quiero todos los meses que vienen contigo." },
  { titulo: "Seis meses", texto: "Medio año juntos. La mejor mitad de cualquier año." },
  { titulo: "Siete meses", texto: "Cada mes te quiero un poquito más, y ya no sé dónde guardar tanto." },
  { titulo: "Ocho meses", texto: "Ocho meses, y sigues siendo mi lugar seguro." },
  { titulo: "Nueve meses", texto: "Nueve meses de nosotros. Gracias por quedarte." },
  { titulo: "Diez meses", texto: "Diez meses, y ya no imagino mis días sin ti." },
  { titulo: "Once meses", texto: "A un paso de nuestro primer año. Qué rápido pasa el tiempo cuando eres feliz." },
  { titulo: "Nuestro primer año", texto: "Un año entero a tu lado. Por muchos, muchos más." }
];

const RAZONES = [
  "Por cómo te ríes, aunque el chiste sea malo.",
  "Porque contigo puedo ser yo mismo, sin miedo.",
  "Por cómo me cuidas sin que te lo pida.",
  "Porque haces que los días normales sean especiales.",
  "Por tus ojos cuando me miras.",
  "Porque me escuchas incluso cuando hablo puras tonteras.",
  "Por lo fuerte que eres, aunque a veces no lo veas.",
  "Porque tus abrazos arreglan cualquier día malo.",
  "Por tu forma de ver la vida.",
  "Porque me haces querer ser mejor persona.",
  "Por las conversaciones que no quiero que se terminen.",
  "Porque eres tú. Y con eso basta."
];

const SOBRES = [
  { cuando: "estés triste", texto: "Mi amor, está bien no estar bien. Respira, toma agüita y recuerda que no estás sola: yo estoy contigo, aunque sea a la distancia. Escríbeme, que quiero acompañarte. Esto también va a pasar, y yo voy a estar ahí cuando pase." },
  { cuando: "me extrañes", texto: "Yo también te estoy extrañando, te lo aseguro. Cierra los ojos y piensa en nuestro último abrazo; pronto viene el siguiente. Mientras tanto, mándame un mensaje, que nada me alegra más el día que saber de ti." },
  { cuando: "no puedas dormir", texto: "Deja el celular un ratito, ponte cómoda y piensa en algo bonito, como nosotros riéndonos de cualquier tontera. Mañana va a ser un buen día. Que sueñes conmigo. Buenas noches, preciosa." },
  { cuando: "estés estresada", texto: "Eres capaz de mucho más de lo que crees. Haz una cosa a la vez, sin apuro. Y cuando termines, te debo un abrazo largo y algo rico para comer. Estoy orgulloso de ti, siempre." },
  { cuando: "necesites reírte", texto: "Recuerda que tu novio es tan tierno como torpe, y que te quiere tanto que hizo una página web entera solo para ti. Si eso no te saca una sonrisa, el próximo vale de amor va por mi cuenta." },
  { cuando: "dudes de lo que siento", texto: "Te quiero. No por un rato, no a medias. Te quiero en serio, con todo lo que soy. Si alguna vez lo olvidas, vuelve a esta página: aquí siempre va a estar escrito." }
];

const VALES = [
  { titulo: "Un abrazo eterno", texto: "Válido por un abrazo de esos que no se terminan." },
  { titulo: "Tú eliges la película", texto: "Sin reclamos, aunque sea la tercera vez que la vemos." },
  { titulo: "Una cita sorpresa", texto: "Yo planifico todo, tú solo te arreglas." },
  { titulo: "Antojo cumplido", texto: "Te llevo lo que se te antoje: completo, helado, sushi o lo que digas." },
  { titulo: "Masaje de espalda", texto: "Diez minutos de masaje, sin apuro." },
  { titulo: "Perdón automático", texto: "Ganas la discusión, aunque no tengas la razón." },
  { titulo: "Un día entero juntos", texto: "Un día completo solo para nosotros dos." },
  { titulo: "Paseo al atardecer", texto: "Salimos a caminar y a ver el atardecer, de la mano." }
];

const PLANES = [
  "Ver el atardecer desde el Cerro San Cristóbal",
  "Hacer un picnic en un parque",
  "Cocinar juntos algo rico (y que nos quede bien)",
  "Tomarnos una foto en una cabina de fotos",
  "Ir a la playa un día completo",
  "Celebrar nuestro primer año juntos",
  "Maratón de películas con frazada y cabritas",
  "Ir a un concierto juntos",
  "Hacer un viaje los dos solos",
  "Ver las estrellas lejos de la ciudad",
  "Ir a comer a un lugar nuevo cada mes",
  "Bailar juntos, aunque no sepamos"
];

const CARTA = [
  "Mi amor:",
  "Quise hacerte algo distinto, algo que pudieras abrir cuando quisieras y que te recordara lo importante que eres para mí.",
  "Desde el 18 de agosto mi vida cambió para mejor. Llegaste sin avisar y, de a poco, te convertiste en la persona en la que pienso al despertar y antes de dormir. Gracias por cada risa, cada conversación, cada abrazo y por tener tanta paciencia conmigo.",
  "Me encanta quién soy cuando estoy contigo. Me haces sentir tranquilo, querido y con ganas de construir cosas bonitas. No sé qué nos espera, pero sí sé que quiero vivirlo a tu lado.",
  "Esta página es solo un pedacito de todo lo que siento por ti. Lo demás te lo voy a ir demostrando día a día.",
  "Gracias por elegirme. Yo te elijo a ti, hoy y todos los días."
];

/* ===========================================================
   De aquí para abajo no hace falta tocar nada
   =========================================================== */

const $ = id => document.getElementById(id);
const esc = t => String(t).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const PATH = "M12 21C6 16 2 12.5 2 8.5 2 5.4 4.4 3 7.5 3c1.8 0 3.5.9 4.5 2.3C13 3.9 14.7 3 16.5 3 19.6 3 22 5.4 22 8.5c0 4-4 7.5-10 12.5z";
const heart = (w, c = "currentColor") => `<svg width="${w}" height="${w}" viewBox="0 0 24 24" aria-hidden="true"><path d="${PATH}" style="fill:${c}"/></svg>`;
// Destellos del tema: estrella, brillo de 4 puntas y mariposa
const FORMAS = [
  "M12 2l2.9 6.9 7.1.6-5.4 4.7 1.7 7.3L12 17.8 5.7 21.5l1.7-7.3L2 9.5l7.1-.6z",
  "M12 1c.8 6.2 4.8 10.2 11 11-6.2.8-10.2 4.8-11 11-.8-6.2-4.8-10.2-11-11 6.2-.8 10.2-4.8 11-11z",
  "M12 8c-1-4-4-6-8-5 0 4 1 7 5 8-3 1-5 4-4 8 4 0 6-2 7-5 1 3 3 5 7 5 1-4-1-7-4-8 4-1 5-4 5-8-4-1-7 1-8 5z"
];
const COLORES = ["var(--lav)", "var(--gold)"];
const brillo = (i, w) => `<svg width="${w}" height="${w}" viewBox="0 0 24 24" aria-hidden="true"><path d="${FORMAS[i % 3]}" style="fill:${COLORES[i % 2]}"/></svg>`;
const sinMovimiento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
// Pausa animaciones infinitas con la pestaña oculta
document.addEventListener("visibilitychange", () => {
  const estado = document.hidden ? "paused" : "running";
  document.querySelectorAll(".flota, .lluvia").forEach(el => { el.style.animationPlayState = estado; });
});
const guardar = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
const leer = k => { try { const v =JSON.parse(localStorage.getItem(k)); return Array.isArray(v) ? v : []; } catch (e) { return []; } };
const llover = () => {
  if (sinMovimiento) return;
  for (let i = 0; i < 12; i++) {
    const el = document.createElement("div");
    el.className = "lluvia";
    el.style.left = Math.random() * 100 + "vw";
    el.style.animationDelay = Math.random() * 1.2 + "s";
    el.innerHTML = brillo(i, 14 + Math.random() * 18);
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 4600);
  }
};

// Lluvia de estrellas (máx 30 nodos, solo transform/opacity vía WAAPI, se limpia sola)
let vivos = 0;
const celebrar = () => {
  if (sinMovimiento) return;
  const n = 30 - vivos;
  for (let i = 0; i < n; i++) {
    const el = document.createElement("div");
    el.className = "estrella";
    el.setAttribute("aria-hidden", "true");
    el.style.cssText = "left:" + Math.random() * 100 + "vw;top:-30px";
    el.innerHTML = brillo(i, 12 + Math.random() * 20);
    document.body.appendChild(el);
    vivos++;
    const dx = (Math.random() - 0.5) * 160, dy = innerHeight + 60, giro = (Math.random() - 0.5) * 720;
    const anim = el.animate([
      { transform: "translate(0,0) rotate(0deg) scale(.4)", opacity: 0 },
      { transform: `translate(${dx * 0.2}px,${dy * 0.15}px) rotate(${giro * 0.2}deg) scale(1.2)`, opacity: 1, offset: 0.15 },
      { transform: `translate(${dx}px,${dy}px) rotate(${giro}deg) scale(.8)`, opacity: 0 }
    ], { duration: 2400 + Math.random() * 1800, delay: Math.random() * 900, easing: "ease-in", fill: "backwards" });
    anim.onfinish = anim.oncancel = () => { el.remove(); vivos--; };
  }
};

// Portada
$("flotantes").innerHTML = sinMovimiento ? "" : Array.from({ length: 10 }, (_, i) =>
  `<svg class="flota" style="left:${(i * 10 + 3) % 100}%;width:${14 + (i % 4) * 8}px;animation-delay:${-i * 0.8}s;animation-duration:${8 + (i % 5)}s" viewBox="0 0 24 24"><path d="${FORMAS[i % 3]}" style="fill:${COLORES[i % 2]}"/></svg>`).join("");
let ctrlMusica = null, quierePlay = false;
let musicaAlAbrir = () => {}; // la define el bloque de música (plan B)
const musicaPausada = () => { try { return localStorage.getItem("antonia-musica-pausada") === "1"; } catch (e) { return false; } };
$("abrir").addEventListener("click", () => {
  if (!musicaPausada()) { if (ctrlMusica) { try { ctrlMusica.play(); } catch (e) {} } else quierePlay = true; }
  musicaAlAbrir();
  $("sobre").classList.add("abierto");
  llover();
  setTimeout(() => mostrar("contador"), 1100);
});

// Recorrido en orden: solo avanzar con "Siguiente" o volver con "Atrás"
const ORDEN = [
  { id: "contador", titulo: "Nuestro tiempo" },
  { id: "frase", titulo: "Frase del día" },
  { id: "historia", titulo: "Nuestra historia" },
  { id: "galeria", titulo: "Nuestro álbum" },
  { id: "razones", titulo: "Por qué te quiero" },
  { id: "cuando", titulo: "Ábrelo cuando…" },
  { id: "vales", titulo: "Vales de amor" },
  { id: "planes", titulo: "Nuestros planes" },
  { id: "carta", titulo: "Mi carta" },
  { id: "final", titulo: "Una pregunta" }
];
ORDEN.forEach((s, i) => {
  const sec = $(s.id);
  const puntos = ORDEN.map((_, j) => `<i class="${j <= i ? "on" : ""}"></i>`).join("");
  const h2 = sec.querySelector("h2");
  const tit = h2 ? h2.textContent.replace(/\s+/g, " ").trim() : "";
  const nn = n => String(n).padStart(2, "0");
  const txtPista = `Pista ${nn(i + 1)} de ${nn(ORDEN.length)}` + (tit ? `<span class="pista-sep"> · </span><span class="pista-tit">${esc(tit)}</span>` : "");
  sec.insertAdjacentHTML("afterbegin", `<div class="barra"><button data-ir="${i - 1}">&larr; Atrás</button><span class="paso">${txtPista}<span class="puntos" aria-hidden="true">${puntos}</span></span></div>`);
  const prox = ORDEN[i + 1];
  sec.insertAdjacentHTML("beforeend", prox
    ? `<div class="sig"><button data-ir="${i + 1}">Siguiente: ${esc(prox.titulo)} &rarr;</button></div>`
    : `<div class="sig" style="justify-content:center"><button data-ir="-1">Volver a empezar</button></div>`);
});
let enTransicion = false;
const cambiar = id => {
  document.querySelectorAll("body>section").forEach(s => s.classList.toggle("activa", s.id === id));
  if (id === "carta") respaldoCarta();
  if (id === "final") resetFinal();
  if (id === "galeria") construirGaleria();
  window.scrollTo(0, 0);
  const h = document.querySelector("#" + id + " h2");
  if (h) { h.setAttribute("tabindex", "-1"); h.focus({ preventScroll: true }); }
};
const mostrar = id => {
  let hecho = false, respaldo;
  const ir = () => { if (!hecho) { hecho = true; clearTimeout(respaldo); cambiar(id); } };
  if (!sinMovimiento && document.startViewTransition) {
    enTransicion = true;
    const libre = () => { enTransicion = false; };
    try {
      const t = document.startViewTransition(ir);
      [t.ready, t.updateCallbackDone].forEach(p => p && p.catch(() => {}));
      if (t.finished) t.finished.catch(() => {}).then(libre); else libre();
    } catch (e) { ir(); libre(); }
    respaldo = setTimeout(() => { ir(); libre(); }, 600);
  } else ir();
};
document.addEventListener("click", e => {
  const b = e.target.closest("[data-ir]"); if (!b) return;
  const n = +b.dataset.ir;
  if (n < 0) { $("sobre").classList.remove("abierto"); mostrar("portada"); }
  else mostrar(ORDEN[n].id);
});
// Galería + visor (se construye la primera vez que se muestra #galeria)
const visor = $("visor"), visorImg = $("visor-img");
const visorAbierto = () => !!visor && visor.hasAttribute("open");
let galeriaLista = false, visorIdx = 0, visorOrigen = null;
const mostrarFoto = i => {
  visorIdx = (i + GALERIA.length) % GALERIA.length;
  visorImg.src = GALERIA[visorIdx].src;
  visorImg.alt = GALERIA[visorIdx].alt;
};
const cerrarVisor = () => {
  if (visor.close) visor.close(); else visor.removeAttribute("open");
  if (visorOrigen && visorOrigen.focus) visorOrigen.focus({ preventScroll: true });
  visorOrigen = null;
};
function construirGaleria() {
  const lista = $("galeria-lista");
  if (galeriaLista || !lista) return;
  galeriaLista = true;
  lista.innerHTML = GALERIA.map((g, i) =>
    `<figure class="gal-item ${g.h ? "h" : "v"}" style="--rot:${i % 2 ? 3 : -3}deg"><button type="button" class="gal-btn" data-g="${i}" aria-label="Ver foto ${i + 1}"><img src="${g.src}" loading="lazy" decoding="async" alt="${esc(g.alt)}"></button></figure>`).join("");
  if (!visor || !visorImg) return;
  lista.addEventListener("click", e => {
    const b = e.target.closest(".gal-btn"); if (!b) return;
    visorOrigen = b;
    mostrarFoto(+b.dataset.g);
    if (visor.showModal) visor.showModal(); else visor.setAttribute("open", "");
    const c = $("visor-cerrar"); if (c) c.focus({ preventScroll: true });
  });
  const cerrar = $("visor-cerrar");
  if (cerrar) cerrar.addEventListener("click", cerrarVisor);
  visor.addEventListener("click", e => { if (e.target === visor) cerrarVisor(); });
  // Esc nativo cierra el dialog: devolver el foco
  visor.addEventListener("close", () => {
    if (visorOrigen && visorOrigen.focus) visorOrigen.focus({ preventScroll: true });
    visorOrigen = null;
  });
  visor.addEventListener("keydown", e => {
    if (e.key === "ArrowLeft") { e.preventDefault(); mostrarFoto(visorIdx - 1); }
    else if (e.key === "ArrowRight") { e.preventDefault(); mostrarFoto(visorIdx + 1); }
    else if (e.key === "Escape" && !visor.showModal) cerrarVisor();
  });
}

// Teclas ← → para Atrás / Siguiente (sin foco en campos)
document.addEventListener("keydown", e => {
  if ((e.key !== "ArrowLeft" && e.key !== "ArrowRight") || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
  if (enTransicion) return;
  if (visorAbierto()) return;
  const t = e.target;
  if (t && t.closest && (t.closest("summary, details") || (t.closest("button") && !t.closest("button").hasAttribute("data-ir")))) return;
  const a = document.activeElement;
  if (a && (a.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName))) return;
  const sec = document.querySelector("body>section.activa");
  const b = sec && sec.querySelector(e.key === "ArrowLeft" ? ".barra [data-ir]" : ".sig [data-ir]");
  if (b && +b.dataset.ir >= 0) b.click();
});
mostrar("portada");

// Contador
const inicio = new Date(INICIO.anio, INICIO.mes - 1, INICIO.dia);
const tick = () => {
  const ms = Math.max(0, Date.now() - inicio.getTime());
  $("d").textContent = Math.floor(ms / 864e5).toLocaleString("es-CL");
  $("h").textContent = Math.floor(ms / 36e5 % 24);
  $("m").textContent = Math.floor(ms / 6e4 % 60);
  $("s").textContent = Math.floor(ms / 1e3 % 60);
};
tick();
let reloj = setInterval(tick, 1000);
document.addEventListener("visibilitychange", () => {
  clearInterval(reloj);
  if (!document.hidden) { tick(); reloj = setInterval(tick, 1000); }
});

const hoy = new Date(); hoy.setHours(0, 0, 0, 0);
const mesesEntre = (a, b) => (b.getFullYear() - a.getFullYear()) * 12 + b.getMonth() - a.getMonth();
const nombreMeses = n => n % 12 === 0 ? `${n / 12} ${n === 12 ? "año" : "años"}` : `${n} ${n === 1 ? "mes" : "meses"}`;
{
  let prox = new Date(hoy.getFullYear(), hoy.getMonth(), INICIO.dia);
  if (prox < hoy) prox = new Date(hoy.getFullYear(), hoy.getMonth() + 1, INICIO.dia);
  const falta = Math.round((prox - hoy) / 864e5);
  const n = mesesEntre(inicio, prox);
  $("mes").textContent = falta === 0 ? `Hoy cumplimos ${nombreMeses(n)} juntos. Feliz mesiversario, mi amor.` : `Faltan ${falta} ${falta === 1 ? "día" : "días"} para cumplir ${nombreMeses(n)} juntos.`;
}

// Frase del día
const diaDelAnio = Math.floor((hoy - new Date(hoy.getFullYear(), 0, 0)) / 864e5);
let fi = diaDelAnio % FRASES.length;
$("frase-texto").textContent = FRASES[fi];
$("otra").addEventListener("click", () => {
  let n; do { n = Math.floor(Math.random() * FRASES.length); } while (n === fi && FRASES.length > 1);
  fi = n; $("frase-texto").textContent = FRASES[fi];
});

// Línea de tiempo mes a mes
{
  const fmt = d => d.toLocaleDateString("es-CL", { day: "numeric", month: "long", year: "numeric" });
  const items = [];
  for (let n = 0; n < 120; n++) {
    const f = new Date(INICIO.anio, INICIO.mes - 1 + n, INICIO.dia);
    const info = MESES[n] || { titulo: nombreMeses(n), texto: "Otro mes a tu lado. Y van a venir muchos más." };
    const prox = f > hoy;
    const iso = `${f.getFullYear()}-${String(f.getMonth() + 1).padStart(2, "0")}-${String(f.getDate()).padStart(2, "0")}`;
    items.push(`<li class="hito${prox ? " prox" : ""}"><figure class="polaroid${FOTOS.includes(n + 1) ? "" : " sin-foto"}"><div class="foto">${FOTOS.includes(n + 1) ? `<img src="img/mes-${n + 1}.jpg" alt="" loading="lazy">` : ""}</div><figcaption><time class="fecha" datetime="${iso}">${fmt(f)}</time><span class="mes">${esc(info.titulo)}</span><span class="txt">${esc(info.texto)}</span></figcaption></figure></li>`);
    if (f > hoy) break;
  }
  $("linea").innerHTML = items.join("");
  $("linea").querySelectorAll("img").forEach(im => im.addEventListener("error", () => {
    const fig = im.closest("figure"); if (fig) fig.classList.add("sin-foto");
    im.remove();
  }));
}

// Razones
$("tarjetas").innerHTML = RAZONES.map((r, i) => `
  <button class="tarjeta" aria-pressed="false"><span class="giro">
    <span class="cara frente"><span><b>${i + 1}</b><small>toca para ver</small></span></span>
    <span class="cara atras">${esc(r)}</span>
  </span></button>`).join("");
$("tarjetas").addEventListener("click", e => { const t = e.target.closest(".tarjeta"); if (t) t.setAttribute("aria-pressed", String(t.classList.toggle("vuelta"))); });

// Ábrelo cuando
$("sobres").innerHTML = SOBRES.map(s => `
  <details><summary>${heart(22, "var(--accent)")}Ábrelo cuando ${esc(s.cuando)}</summary><p>${esc(s.texto)}</p></details>`).join("");

// Vales
let usados = leer("antonia-vales");
const pintarVales = () => {
  $("lista-vales").innerHTML = VALES.map((v, i) => {
    const u = usados.includes(i);
    return `<div class="vale${u ? " usado" : ""}"><h3>${esc(v.titulo)}</h3><p>${esc(v.texto)}</p><button data-i="${i}" aria-pressed="${u}">${u ? "Canjeado" : "Canjear"}</button></div>`;
  }).join("");
};
pintarVales();
$("lista-vales").addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return;
  const i = +b.dataset.i;
  if (usados.includes(i)) usados = usados.filter(x => x !== i);
  else { usados.push(i); llover(); }
  guardar("antonia-vales", usados); pintarVales();
  const nb = $("lista-vales").querySelector(`button[data-i="${i}"]`); if (nb) nb.focus();
});

// Planes
let hechos = leer("antonia-planes");
$("avance").setAttribute("aria-live", "polite");
$("avance").setAttribute("role", "status");
const avance = () => { $("avance").textContent = `${hechos.length} de ${PLANES.length} cumplidos`; $("avance").style.setProperty("--p", (hechos.length / PLANES.length * 100) + "%"); };
$("lista-planes").innerHTML = PLANES.map((p, i) => `
  <li><label><input type="checkbox" data-i="${i}"${hechos.includes(i) ? " checked" : ""}><span>${esc(p)}</span></label></li>`).join("");
avance();
$("lista-planes").addEventListener("change", e => {
  const i = +e.target.dataset.i;
  hechos = e.target.checked ? [...hechos, i] : hechos.filter(x => x !== i);
  guardar("antonia-planes", hechos); avance();
  const li = e.target.closest("li");
  if (li && e.target.checked && !sinMovimiento) {
    li.classList.remove("destello"); void li.offsetWidth; li.classList.add("destello");
    setTimeout(() => li.classList.remove("destello"), 800);
  }
});

// Música de fondo (API iFrame de Spotify, contenedor oculto)
{
  const btn = $("musica"), ahora = $("ahora-suena");
  let sono = false, timerB = null;
  const textoAhora = ahora ? ahora.textContent : "";
  const guardaPausa = v => { try { localStorage.setItem("antonia-musica-pausada", v); } catch (e) {} };
  const estado = sonando => {
    if (!btn) return;
    btn.classList.toggle("sonando", sonando);
    btn.setAttribute("aria-pressed", String(sonando));
    btn.setAttribute("aria-label", sonando ? "Pausar música" : "Reproducir música");
  };
  estado(false);
  if (ahora) ahora.setAttribute("aria-hidden", "true");
  const cont = document.createElement("div");
  cont.id = "reproductor-oculto";
  const ocultoCss = "position:fixed;left:-9999px;width:300px;height:80px;opacity:0;pointer-events:none";
  cont.style.cssText = ocultoCss;
  const dest = document.createElement("div");
  cont.appendChild(dest);
  document.body.appendChild(cont);
  const mostrarTarjeta = () => {
    cont.classList.add("visible");
    cont.style.left = ""; cont.style.opacity = ""; cont.style.pointerEvents = "";
    cont.style.height = "152px";
  };
  const ocultarTarjeta = () => { cont.classList.remove("visible"); cont.style.cssText = ocultoCss; };
  const toca = () => {
    if (musicaPausada()) return;
    if (btn) btn.classList.add("toca");
    if (ahora) ahora.textContent = "Toca para escuchar ♪";
  };
  const quitaToca = () => {
    if (btn) btn.classList.remove("toca");
    if (ahora && ahora.textContent === "Toca para escuchar ♪") ahora.textContent = textoAhora;
  };
  const fallo = () => { if (btn) btn.style.display = "none"; };
  musicaAlAbrir = () => {
    if (musicaPausada()) return;
    clearTimeout(timerB);
    timerB = setTimeout(() => { if (!sono) toca(); }, 2500);
  };
  if (btn) btn.addEventListener("click", () => {
    if (cont.classList.contains("visible")) { ocultarTarjeta(); return; }
    if (btn.classList.contains("toca")) { mostrarTarjeta(); quitaToca(); return; }
    if (!ctrlMusica) { quierePlay = !quierePlay; guardaPausa(quierePlay ? "0" : "1"); return; }
    guardaPausa(sono ? "1" : "0");
    try { ctrlMusica.togglePlay(); } catch (e) {}
  });
  window.onSpotifyIframeApiReady = IFrameAPI => {
    try {
      IFrameAPI.createController(dest, { uri: "spotify:album:5AEDGbliTTfjOB8TSm1sxt", width: 300, height: 80 }, c => {
        ctrlMusica = c;
        const f = cont.querySelector("iframe");
        if (f) {
          const a = f.getAttribute("allow") || "";
          if (!/autoplay/.test(a) || !/encrypted-media/.test(a)) {
            f.setAttribute("allow", "autoplay; encrypted-media");
          }
        }
        c.addListener("playback_update", e => {
          const d = e && e.data; if (!d) return;
          sono = !d.isPaused;
          estado(sono);
          if (sono) { clearTimeout(timerB); quitaToca(); ocultarTarjeta(); }
        });
        if (quierePlay) { quierePlay = false; try { c.play(); } catch (e) {} }
      });
    } catch (e) { fallo(); }
  };
  const s = document.createElement("script");
  s.src = "https://open.spotify.com/embed/iframe-api/v1";
  s.async = true;
  s.onerror = () => fallo();
  document.head.appendChild(s);
}

// Chips de canción
[["frase", "Enchanted"], ["historia", "Mine"], ["razones", "Sparks Fly"], ["carta", "Long Live"]].forEach(([id, t]) => {
  const h = document.querySelector("#" + id + (id === "frase" ? " .banda" : " h2")); if (!h) return;
  h.insertAdjacentHTML("afterend", `<span class="cancion">♪ ${esc(t)}</span>`);
});

// Carta
$("texto-carta").innerHTML = CARTA.map(p => `<p>${esc(p)}</p>`).join("");
{
  const ps = $("texto-carta").querySelectorAll("p");
  if (sinMovimiento || !("IntersectionObserver" in window)) ps.forEach(p => p.classList.add("visible"));
  else {
    $("texto-carta").classList.add("revela");
    const o = new IntersectionObserver(es => {
      let k = 0;
      es.forEach(x => {
        if (!x.isIntersecting) return;
        x.target.style.transitionDelay = k++ * 0.25 + "s";
        x.target.classList.add("visible");
        o.unobserve(x.target);
      });
    }, { threshold: 0.2 });
    ps.forEach(p => o.observe(p));
  }
}
let timerCarta;
function respaldoCarta() {
  clearTimeout(timerCarta);
  timerCarta = setTimeout(() => {
    $("texto-carta").querySelectorAll("p:not(.visible)").forEach(p => p.classList.add("visible"));
  }, 2500);
}

// Pregunta final
const btnSi = $("si"), btnNo = $("no");
const TEXTOS_NO = ["No", "¿Segura?", "Piénsalo bien", "Error 404: no encontrado", "Ni lo intentes", "Ya po, aprieta el Sí"];
let intentosNo = 0, bloqueoNo = false, timerBloqueo, siPulsado = false;
const MARGEN = 20;
const finalActiva = () => $("final").classList.contains("activa");
const chocan = (a, b, h) => a.left < b.right + h && a.right > b.left - h && a.top < b.bottom + h && a.bottom > b.top - h;

function resetFinal() {
  if (!btnSi || !btnNo) return;
  clearTimeout(timerBloqueo);
  bloqueoNo = false; intentosNo = 0; siPulsado = false; destNo = null; escPrevNo = 1;
  btnNo.classList.remove("huye", "oculto");
  btnNo.style.left = ""; btnNo.style.top = "";
  btnNo.removeAttribute("aria-hidden"); btnNo.removeAttribute("tabindex");
  btnNo.style.setProperty("--esc", 1); btnSi.style.setProperty("--esc", 1);
  btnNo.textContent = TEXTOS_NO[0];
  $("respuesta").textContent = "";
}

// Rects FINALES (sin depender de transiciones en curso): el centro no cambia con scale (transform-origin:center)
const rectFinal = (el, esc) => {
  const r = el.getBoundingClientRect(), w = el.offsetWidth * esc, h = el.offsetHeight * esc;
  const cx = (r.left + r.right) / 2, cy = (r.top + r.bottom) / 2;
  return { left: cx - w / 2, top: cy - h / 2, right: cx + w / 2, bottom: cy + h / 2 };
};
const escDe = el => parseFloat(el.style.getPropertyValue("--esc")) || 1;
const zonasProhibidas = () => {
  const p = [rectFinal(btnSi, escDe(btnSi))];
  ["#final h2", "#respuesta", "#final .barra"].forEach(s => { const el = document.querySelector(s); if (el) p.push(el.getBoundingClientRect()); });
  const mus = $("musica");
  if (mus && getComputedStyle(mus).display !== "none") p.push(mus.getBoundingClientRect());
  return p;
};
let destNo = null, escPrevNo = 1; // rect final de #no (tras la transición)

// Coloca #no en una posición libre (left/top en px, dentro de la ventana) usando su escala objetivo
function posicionarNo() {
  const vw = document.documentElement.clientWidth, vh = document.documentElement.clientHeight;
  const esc = escDe(btnNo);
  const w = btnNo.offsetWidth * esc, h = btnNo.offsetHeight * esc;
  const cur = destNo || rectFinal(btnNo, esc);
  const prohibidos = zonasProhibidas();
  // la escala previa (mayor) también debe caber en margen mientras dura la transición
  const ex = Math.max(0, btnNo.offsetWidth * escPrevNo - w) / 2, ey = Math.max(0, btnNo.offsetHeight * escPrevNo - h) / 2;
  const minX = MARGEN + ex, maxX = vw - MARGEN - w - ex, minY = MARGEN + ey, maxY = vh - MARGEN - h - ey;
  const libre = (x, y) => {
    const c = { left: x, top: y, right: x + w, bottom: y + h };
    return !prohibidos.some(p => chocan(c, p, 12));
  };
  let mejor = null;
  if (maxX >= minX && maxY >= minY) {
    for (let i = 0; i < 60; i++) {
      const x = minX + Math.random() * (maxX - minX), y = minY + Math.random() * (maxY - minY);
      if (libre(x, y)) { mejor = [x, y]; break; }
    }
    if (!mejor) {
      // barrido en rejilla: el candidato libre más lejano de la posición actual
      let dmax = -1;
      for (let x = minX; x <= maxX + 0.5; x += 20) for (let y = minY; y <= maxY + 0.5; y += 20) {
        if (!libre(x, y)) continue;
        const d = Math.hypot(x - cur.left, y - cur.top);
        if (d > dmax) { dmax = d; mejor = [x, y]; }
      }
    }
    if (!mejor) {
      let dmax = -1;
      [[minX, minY], [maxX, minY], [minX, maxY], [maxX, maxY]].forEach(([x, y]) => {
        if (!libre(x, y)) return;
        const d = Math.hypot(x - cur.left, y - cur.top);
        if (d > dmax) { dmax = d; mejor = [x, y]; }
      });
      if (!mejor) return; // sin hueco libre: #no se queda donde está
    }
  } else mejor = [Math.max(0, minX), Math.max(0, minY)];
  // left/top son del box sin escalar; el rect escalado queda centrado en él
  btnNo.style.left = Math.round(mejor[0] - (btnNo.offsetWidth - w) / 2) + "px";
  btnNo.style.top = Math.round(mejor[1] - (btnNo.offsetHeight - h) / 2) + "px";
  destNo = { left: mejor[0], top: mejor[1], right: mejor[0] + w, bottom: mejor[1] + h };
}

// Única vía de huida: cuenta, texto, escala y posición; un solo bloqueo hasta terminar la transición
function intentar() {
  if (siPulsado || !finalActiva() || btnNo.classList.contains("oculto")) return;
  if (bloqueoNo) return;
  bloqueoNo = true;
  clearTimeout(timerBloqueo);
  timerBloqueo = setTimeout(verificarNo, 320);
  if (!btnNo.classList.contains("huye")) {
    const r = btnNo.getBoundingClientRect();
    btnNo.style.left = r.left + "px"; btnNo.style.top = r.top + "px";
    btnNo.classList.add("huye");
    destNo = { left: r.left, top: r.top, right: r.right, bottom: r.bottom };
  }
  escPrevNo = escDe(btnNo);
  intentosNo++;
  btnNo.style.setProperty("--esc", Math.max(0.5, 1 - 0.1 * intentosNo));
  btnNo.textContent = TEXTOS_NO[Math.min(intentosNo, TEXTOS_NO.length - 1)];
  // #si crece con tope que quepa en ventana
  const vw = document.documentElement.clientWidth, vh = document.documentElement.clientHeight;
  const tope = Math.max(1, Math.min((vw - 2 * MARGEN) / btnSi.offsetWidth, (vh - 2 * MARGEN) / btnSi.offsetHeight));
  btnSi.style.setProperty("--esc", Math.min(1 + 0.08 * intentosNo, tope));
  posicionarNo();
}

// Fin de la transición: libera el bloqueo y, si #no solapa alguna zona prohibida, reposiciona una vez
function verificarNo() {
  bloqueoNo = false;
  if (!finalActiva() || siPulsado || !destNo || !btnNo.classList.contains("huye")) return;
  if (zonasProhibidas().some(q => chocan(destNo, q, 12))) posicionarNo();
}

if (btnSi && btnNo) {
  btnSi.addEventListener("click", () => {
    $("respuesta").textContent = btnSi.dataset.r;
    siPulsado = true;
    btnNo.classList.add("oculto");
    btnNo.setAttribute("aria-hidden", "true"); btnNo.setAttribute("tabindex", "-1");
    celebrar();
  });
  let rafMove = 0, ultimoPtr = null;
  document.addEventListener("pointermove", e => {
    if (e.pointerType !== "mouse" || siPulsado) return;
    ultimoPtr = { x: e.clientX, y: e.clientY };
    if (rafMove) return;
    rafMove = requestAnimationFrame(() => {
      rafMove = 0;
      if (siPulsado || !finalActiva() || btnNo.classList.contains("oculto")) return;
      // cerca del rect vivo o del destino de la transición en curso
      const cerca = r => Math.hypot(Math.max(r.left - ultimoPtr.x, 0, ultimoPtr.x - r.right), Math.max(r.top - ultimoPtr.y, 0, ultimoPtr.y - r.bottom)) < 80;
      if (cerca(btnNo.getBoundingClientRect()) || (destNo && btnNo.classList.contains("huye") && cerca(destNo))) intentar();
    });
  });
  btnNo.addEventListener("pointerenter", e => { if (e.pointerType === "mouse") intentar(); });
  btnNo.addEventListener("touchstart", e => { e.preventDefault(); intentar(); }, { passive: false });
  btnNo.addEventListener("pointerdown", e => { if (e.pointerType === "touch") intentar(); });
  btnNo.addEventListener("click", e => { e.preventDefault(); intentar(); });
  btnNo.addEventListener("keydown", e => {
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); intentar(); }
  });
  const reajustar = () => {
    if (!finalActiva() || !btnNo.classList.contains("huye")) return;
    const vw = document.documentElement.clientWidth, vh = document.documentElement.clientHeight;
    const r = destNo || btnNo.getBoundingClientRect();
    const p = zonasProhibidas();
    const fuera = r.left < MARGEN || r.top < MARGEN || r.right > vw - MARGEN || r.bottom > vh - MARGEN;
    if (fuera || p.some(q => chocan(r, q, 12))) posicionarNo();
  };
  window.addEventListener("resize", reajustar);
  window.addEventListener("orientationchange", () => setTimeout(reajustar, 200));
  document.querySelectorAll('[data-ir="-1"]').forEach(b => b.addEventListener("click", resetFinal));
}
}
