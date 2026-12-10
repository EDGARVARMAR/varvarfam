/* Sitio web de Mate Fam: textos en 4 idiomas y lista de juegos. El idioma se elige con los botones de arriba
   (se recuerda en este navegador) o con ?l=es|en|pt|fr. */
const JUEGO = "https://grand-brioche-7b79ca.netlify.app/";   // dirección del juego publicado

// Tiendas de aplicaciones: cuando Mate Fam esté publicado, pega aquí el enlace de cada tienda.
// Mientras el enlace esté vacío, el botón dice «Próximamente» y no se puede tocar.
const TIENDAS = {
  play:  "",   // ej.: "https://play.google.com/store/apps/details?id=..."
  apple: ""    // ej.: "https://apps.apple.com/app/id..."
};
const TXT_TIENDA = {
  es: { pronto: "Próximamente en", ya: "Disponible en" },
  en: { pronto: "Coming soon on", ya: "Get it on" },
  pt: { pronto: "Em breve no", ya: "Disponível no" },
  fr: { pronto: "Bientôt sur", ya: "Disponible sur" }
};
const ICONO_PLAY = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 3.5v17a1 1 0 0 0 1.5.86l14-8.5a1 1 0 0 0 0-1.72l-14-8.5A1 1 0 0 0 5 3.5z" fill="currentColor"/></svg>`;
const ICONO_APPLE = `<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 6.5 7.5 16M12 6.5l4.5 9.5M8.8 13h6.4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`;

function mostrarTiendas(L) {
  const t = TXT_TIENDA[L];
  const boton = (url, icono, nombre) => {
    const dentro = `${icono}<span><small>${url ? t.ya : t.pronto}</small>${nombre}</span>`;
    return url ? `<a class="tienda" href="${url}" target="_blank" rel="noopener">${dentro}</a>`
               : `<span class="tienda pronto-tienda" aria-disabled="true">${dentro}</span>`;
  };
  const html = boton(TIENDAS.play, ICONO_PLAY, "Google Play") + boton(TIENDAS.apple, ICONO_APPLE, "App Store");
  for (const d of document.querySelectorAll(".tiendas")) d.innerHTML = html;
  // cuando ya haya enlaces en las dos tiendas, se oculta la frase «Muy pronto…»
  for (const p of document.querySelectorAll(".pronto")) p.hidden = Boolean(TIENDAS.play && TIENDAS.apple);
}

const CATEGORIAS = [
  { id: "cuenta", img: "leo.png", color: "#e0a21c", juegos: [1, 2, 3],
    es: ["Cuenta hasta el…", "Cuenta los objetos y elige el número correcto (en el de 30, guárdalos contando)."],
    en: ["Count up to…", "Count the objects and pick the right number (in the 30 game, put them away as you count)."],
    pt: ["Conte até…", "Conte os objetos e escolha o número certo (no de 30, guarde-os contando)."],
    fr: ["Compte jusqu'à…", "Compte les objets et choisis le bon nombre (dans celui de 30, range-les en comptant)."] },
  { id: "antecesor", img: "morita.png", color: "#8a4fd0", juegos: [4, 5],
    es: ["Antecesor y sucesor", "Completa la serie: ¿qué número va antes y cuál después?"],
    en: ["Before and after", "Complete the series: which number comes before and after?"],
    pt: ["Antecessor e sucessor", "Complete a sequência: qual número vem antes e qual vem depois?"],
    fr: ["Avant et après", "Complète la suite : quel nombre vient avant et lequel vient après ?"] },
  { id: "horizontal", img: "mar.png", color: "#3f93c9", juegos: [6, 7],
    es: ["Sumas y restas (horizontal)", "Resuelve sumas y restas escritas en una línea, con ayuda de objetos."],
    en: ["Add & subtract (horizontal)", "Solve additions and subtractions written in a line, helped by objects."],
    pt: ["Somar e subtrair (horizontal)", "Resolva somas e subtrações escritas em uma linha, com a ajuda de objetos."],
    fr: ["Additionner et soustraire (en ligne)", "Résous des additions et des soustractions écrites sur une ligne, avec l'aide d'objets."] },
  { id: "vertical", img: "garin.png", color: "#7a5a3a", juegos: [8, 9],
    es: ["Sumas y restas (vertical)", "Resuelve en columna: primero las unidades y después las decenas, centenas y millares."],
    en: ["Add & subtract (vertical)", "Solve in columns: ones first, then tens, hundreds and thousands."],
    pt: ["Somar e subtrair (vertical)", "Resolva em colunas: primeiro as unidades e depois as dezenas, centenas e milhares."],
    fr: ["Additionner et soustraire (en colonnes)", "Résous en colonnes : d'abord les unités, puis les dizaines, les centaines et les milliers."] }
];
const JUEGOS = {
  1: { es: "Cuento hasta el 30", en: "Count up to 30", pt: "Conte até 30", fr: "Compte jusqu'à 30" },
  2: { es: "Cuenta hasta el 100", en: "Count up to 100", pt: "Conte até 100", fr: "Compte jusqu'à 100" },
  3: { es: "Cuenta hasta el 1000", en: "Count up to 1000", pt: "Conte até 1000", fr: "Compte jusqu'à 1000" },
  4: { es: "Hasta el 100", en: "Up to 100", pt: "Até 100", fr: "Jusqu'à 100" },
  5: { es: "Hasta el 1000", en: "Up to 1000", pt: "Até 1000", fr: "Jusqu'à 1000" },
  6: { es: "Hasta el 100", en: "Up to 100", pt: "Até 100", fr: "Jusqu'à 100" },
  7: { es: "Hasta el 10,000", en: "Up to 10,000", pt: "Até 10.000", fr: "Jusqu'à 10 000" },
  8: { es: "Hasta el 100", en: "Up to 100", pt: "Até 100", fr: "Jusqu'à 100" },
  9: { es: "Hasta el 10,000", en: "Up to 10,000", pt: "Até 10.000", fr: "Jusqu'à 10 000" }
};
// Videos de publicidad (carpeta publicidad/<idioma>/): el anuncio y un clip por tipo de juego
const VIDEOS = {
  es: { tVideos: "Míralo en acción", iVideos: "Así se juega Mate Fam: los personajes hablan, los niños tocan y arrastran, y cada logro se celebra.",
        siguenos: "Síguenos:", tImagenes: "Imágenes", nVideos: "Videos",anuncio: "Anuncio", ampliar: "Ver la imagen completa" },
  en: { tVideos: "See it in action", iVideos: "This is how Mate Fam plays: the characters talk, children tap and drag, and every success is celebrated.",
        siguenos: "Follow us:", tImagenes: "Pictures",nVideos: "Videos", anuncio: "Trailer", ampliar: "See the full picture" },
  pt: { tVideos: "Veja como funciona", iVideos: "Assim se joga Mate Fam: os personagens falam, as crianças tocam e arrastam, e cada conquista é comemorada.",
        siguenos: "Siga a gente:", tImagenes: "Imagens",nVideos: "Vídeos", anuncio: "Anúncio", ampliar: "Ver a imagem inteira" },
  fr: { tVideos: "Découvre-le en action", iVideos: "Voici comment on joue à Mate Fam : les personnages parlent, les enfants touchent et font glisser, et chaque réussite est fêtée.",
        siguenos: "Suis-nous :", tImagenes: "Images",nVideos: "Vidéos", anuncio: "Bande-annonce", ampliar: "Voir l'image en entier" }
};
const CLIPS = [ ["anuncio", null], ["j1", L => JUEGOS[1][L]], ["j2", L => JUEGOS[2][L]], ["j4", L => CATEGORIAS[1][L][0]],
  ["j6", L => CATEGORIAS[2][L][0]], ["j8", L => CATEGORIAS[3][L][0]] ];
const vertical = matchMedia("(max-width: 600px) and (orientation: portrait)");

function ponerClip(L, id) {
  const v = document.getElementById("video");
  const archivo = id === "anuncio" ? (vertical.matches ? "anuncio-v" : "anuncio-h") : id;
  v.classList.toggle("vertical", archivo === "anuncio-v");
  v.poster = `publicidad/${L}/${archivo}.jpg`;
  v.src = `publicidad/${L}/${archivo}.mp4`;
  for (const b of document.querySelectorAll("#clips button")) b.setAttribute("aria-pressed", String(b.dataset.clip === id));
}

function mostrarPublicidad(L) {
  const t = VIDEOS[L];
  document.getElementById("clips").innerHTML = CLIPS.map(([id, nombre]) =>
    `<button data-clip="${id}"><img src="publicidad/${L}/${id === "anuncio" ? "anuncio-h" : id}.jpg" alt="" loading="lazy">${nombre ? nombre(L) : "★ " + t.anuncio}</button>`).join("");
  for (const b of document.querySelectorAll("#clips button")) b.onclick = () => { ponerClip(L, b.dataset.clip); document.getElementById("video").play().catch(() => {}); };
  ponerClip(L, "anuncio");
  document.getElementById("galeria").innerHTML = [1, 2, 3, 4, 5, 6, 7].map(n => {
    const f = `publicidad/${L}/imagen-0${n}.jpg`;
    return `<a href="${f}" target="_blank" rel="noopener" title="${t.ampliar}"><img src="${f}" alt="Mate Fam" loading="lazy" width="1280" height="720"></a>`;
  }).join("");
}

const PASO ={ es: n => `Paso ${n}`, en: n => `Step ${n}`, pt: n => `Passo ${n}`, fr: n => `Étape ${n}` };

const T = {
  es: {
    titulo: "Mate Fam — Juegos de matemáticas para niños",
    nJuegos: "Juegos", nPorQue: "Por qué Mate Fam", nPadres: "Para padres", jugar: "▶ Jugar",
    lema: "Juegos de matemáticas para aprender a contar, sumar y restar con Morita, Leo, Mar, Garín y Loky.",
    jugarAhora: "▶ Jugar ahora", soyPadre: "👪 Soy mamá, papá o maestro",
    sello1: "🎮 9 juegos", sello2: "🗣️ 4 idiomas", sello3: "🚫 Sin anuncios", sello4: "📶 También sin internet",
    tJuegos: "Los juegos", iJuegos: "Cuatro tipos de juego, del más fácil al más difícil. Los personajes dicen cada instrucción en voz alta.",
    tPorQue: "Por qué Mate Fam",
    f1t: "Avanza paso a paso", f1: "Los niveles se desbloquean en orden: primero lo fácil, luego lo difícil. Cada logro abre el siguiente reto.",
    f2t: "Voces en 4 idiomas", f2: "Español, inglés, portugués y francés. Las instrucciones se escuchan, así que se puede jugar antes de saber leer bien.",
    f3t: "Seguro para niños", f3: "Sin anuncios, sin compras, sin cuentas y sin pedir datos personales. El avance se queda en el dispositivo.",
    f4t: "Área para padres", f4: "Mira el avance de cada niño: partidas, estrellas, días jugados y rachas. También puedes abrir todos los niveles.",
    f5t: "En cualquier pantalla", f5: "Celular, tableta o computadora. Se puede instalar como aplicación y jugar sin internet.",
    f6t: "Estrellas e insignias", f6: "Cada partida terminada da estrellas, y hay insignias por rachas y por completar cada tipo de juego.",
    tPersonajes: "Los personajes", pMorita: "una mora muy alegre", pLeo: "un leoncito valiente", pMar: "una estrella de mar", pGarin: "un pequeño detective", pLoky: "el perrito de la familia",
    tEmpezar: "Cómo empezar",
    e1t: "Abre Mate Fam", e1: "Toca «Jugar». Funciona en el navegador del celular, la tableta o la computadora.",
    e2t: "Elige quién juega", e2: "En «Mi perfil», cada niño elige su personaje y guarda su propio avance.",
    e3t: "¡A jugar!", e3: "Elige un juego, escucha la indicación y responde tocando o arrastrando.",
    instalarT: "📲 Instálalo como aplicación",
    instalarIOS: "<b>iPhone o iPad:</b> abre Mate Fam en Safari y toca Compartir → Agregar a inicio.",
    instalarAndroid: "<b>Android:</b> abre Mate Fam en Chrome, toca el menú ⋮ y luego Instalar aplicación.",
    instalarOffline: "<b>Sin internet:</b> dentro del juego, en Ajustes → Jugar sin internet, toca «Descargar todos los juegos» una vez.",
    pronto: "Muy pronto en Google Play y en la App Store.",
    tPadres: "Para mamás, papás y maestros",
    padres1: "Mate Fam acompaña lo que los niños aprenden en los primeros años de primaria: contar, reconocer números, saber qué número va antes y después, y resolver sumas y restas en línea y en columna.",
    padres2: "El instructivo explica paso a paso cómo funciona todo: cómo se desbloquean los niveles, el área para padres, los ajustes y consejos para acompañar al niño.",
    verGuia: "📘 Ver el instructivo para padres", verPrivacidad: "🔒 Privacidad",
    autor: "Autor del juego y diseño de personajes: Edgar Vargas", voces: "Voces de los personajes creadas con ElevenLabs.",
    privacidad: "Privacidad", guia: "Instructivo para padres" },
  en: {
    titulo: "Mate Fam — Math games for kids",
    nJuegos: "Games", nPorQue: "Why Mate Fam", nPadres: "For parents", jugar: "▶ Play",
    lema: "Math games to learn to count, add and subtract with Morita, Leo, Mar, Garín and Loky.",
    jugarAhora: "▶ Play now", soyPadre: "👪 I'm a parent or teacher",
    sello1: "🎮 9 games", sello2: "🗣️ 4 languages", sello3: "🚫 No ads", sello4: "📶 Works offline too",
    tJuegos: "The games", iJuegos: "Four kinds of game, from easiest to hardest. The characters say every instruction out loud.",
    tPorQue: "Why Mate Fam",
    f1t: "Step by step", f1: "Levels unlock in order: easy first, then harder. Every success opens the next challenge.",
    f2t: "Voices in 4 languages", f2: "Spanish, English, Portuguese and French. Instructions are spoken, so children can play before they read well.",
    f3t: "Safe for kids", f3: "No ads, no purchases, no accounts and no personal data. Progress stays on the device.",
    f4t: "Parents' area", f4: "See each child's progress: rounds, stars, days played and streaks. You can also open every level.",
    f5t: "On any screen", f5: "Phone, tablet or computer. It can be installed as an app and played offline.",
    f6t: "Stars and badges", f6: "Every finished round earns stars, and there are badges for streaks and for completing each kind of game.",
    tPersonajes: "The characters", pMorita: "a cheerful blackberry", pLeo: "a brave little lion", pMar: "a starfish", pGarin: "a little detective", pLoky: "the family puppy",
    tEmpezar: "Getting started",
    e1t: "Open Mate Fam", e1: "Tap “Play”. It works in the browser on a phone, tablet or computer.",
    e2t: "Choose who plays", e2: "In “My profile”, each child picks a character and keeps their own progress.",
    e3t: "Let's play!", e3: "Choose a game, listen to the instruction and answer by tapping or dragging.",
    instalarT: "📲 Install it as an app",
    instalarIOS: "<b>iPhone or iPad:</b> open Mate Fam in Safari and tap Share → Add to Home Screen.",
    instalarAndroid: "<b>Android:</b> open Mate Fam in Chrome, tap the ⋮ menu, then Install app.",
    instalarOffline: "<b>Offline:</b> inside the game, go to Settings → Play offline and tap “Download all games” once.",
    pronto: "Coming soon to Google Play and the App Store.",
    tPadres: "For parents and teachers",
    padres1: "Mate Fam supports what children learn in the first years of primary school: counting, recognizing numbers, knowing which number comes before and after, and solving additions and subtractions in a line and in columns.",
    padres2: "The guide explains everything step by step: how levels unlock, the parents' area, the settings and tips to support your child.",
    verGuia: "📘 Read the parents' guide", verPrivacidad: "🔒 Privacy",
    autor: "Game and character design by Edgar Vargas", voces: "Character voices made with ElevenLabs.",
    privacidad: "Privacy", guia: "Parents' guide" },
  pt: {
    titulo: "Mate Fam — Jogos de matemática para crianças",
    nJuegos: "Jogos", nPorQue: "Por que o Mate Fam", nPadres: "Para os pais", jugar: "▶ Jogar",
    lema: "Jogos de matemática para aprender a contar, somar e subtrair com Morita, Leo, Mar, Garín e Loky.",
    jugarAhora: "▶ Jogar agora", soyPadre: "👪 Sou mãe, pai ou professor",
    sello1: "🎮 9 jogos", sello2: "🗣️ 4 idiomas", sello3: "🚫 Sem anúncios", sello4: "📶 Funciona sem internet",
    tJuegos: "Os jogos", iJuegos: "Quatro tipos de jogo, do mais fácil ao mais difícil. Os personagens falam cada instrução em voz alta.",
    tPorQue: "Por que o Mate Fam",
    f1t: "Passo a passo", f1: "Os níveis são liberados em ordem: primeiro o fácil, depois o difícil. Cada conquista abre o próximo desafio.",
    f2t: "Vozes em 4 idiomas", f2: "Espanhol, inglês, português e francês. As instruções são faladas, então dá para jogar antes de ler bem.",
    f3t: "Seguro para crianças", f3: "Sem anúncios, sem compras, sem contas e sem pedir dados pessoais. O progresso fica no aparelho.",
    f4t: "Área dos pais", f4: "Veja o progresso de cada criança: partidas, estrelas, dias jogados e sequências. Também dá para liberar todos os níveis.",
    f5t: "Em qualquer tela", f5: "Celular, tablet ou computador. Pode ser instalado como aplicativo e jogado sem internet.",
    f6t: "Estrelas e medalhas", f6: "Cada partida terminada dá estrelas, e há medalhas por sequências e por completar cada tipo de jogo.",
    tPersonajes: "Os personagens", pMorita: "uma amora muito alegre", pLeo: "um leãozinho corajoso", pMar: "uma estrela-do-mar", pGarin: "um pequeno detetive", pLoky: "o cachorrinho da família",
    tEmpezar: "Como começar",
    e1t: "Abra o Mate Fam", e1: "Toque em «Jogar». Funciona no navegador do celular, do tablet ou do computador.",
    e2t: "Escolha quem joga", e2: "Em «Meu perfil», cada criança escolhe seu personagem e guarda o próprio progresso.",
    e3t: "Vamos jogar!", e3: "Escolha um jogo, ouça a instrução e responda tocando ou arrastando.",
    instalarT: "📲 Instale como aplicativo",
    instalarIOS: "<b>iPhone ou iPad:</b> abra o Mate Fam no Safari e toque em Compartilhar → Adicionar à Tela de Início.",
    instalarAndroid: "<b>Android:</b> abra o Mate Fam no Chrome, toque no menu ⋮ e depois em Instalar app.",
    instalarOffline: "<b>Sem internet:</b> dentro do jogo, em Ajustes → Jogar sem internet, toque em «Baixar todos os jogos» uma vez.",
    pronto: "Em breve no Google Play e na App Store.",
    tPadres: "Para mães, pais e professores",
    padres1: "O Mate Fam acompanha o que as crianças aprendem nos primeiros anos do ensino fundamental: contar, reconhecer números, saber qual número vem antes e depois, e resolver somas e subtrações em linha e em colunas.",
    padres2: "O guia explica tudo passo a passo: como os níveis são liberados, a área dos pais, os ajustes e dicas para acompanhar a criança.",
    verGuia: "📘 Ver o guia para os pais", verPrivacidad: "🔒 Privacidade",
    autor: "Autor do jogo e design dos personagens: Edgar Vargas", voces: "Vozes dos personagens criadas com ElevenLabs.",
    privacidad: "Privacidade", guia: "Guia para os pais" },
  fr: {
    titulo: "Mate Fam — Jeux de maths pour enfants",
    nJuegos: "Jeux", nPorQue: "Pourquoi Mate Fam", nPadres: "Pour les parents", jugar: "▶ Jouer",
    lema: "Des jeux de maths pour apprendre à compter, additionner et soustraire avec Morita, Leo, Mar, Garín et Loky.",
    jugarAhora: "▶ Jouer maintenant", soyPadre: "👪 Je suis parent ou enseignant",
    sello1: "🎮 9 jeux", sello2: "🗣️ 4 langues", sello3: "🚫 Sans publicité", sello4: "📶 Aussi sans internet",
    tJuegos: "Les jeux", iJuegos: "Quatre types de jeu, du plus facile au plus difficile. Les personnages disent chaque consigne à voix haute.",
    tPorQue: "Pourquoi Mate Fam",
    f1t: "Pas à pas", f1: "Les niveaux se débloquent dans l'ordre : d'abord le facile, puis le difficile. Chaque réussite ouvre le défi suivant.",
    f2t: "Des voix en 4 langues", f2: "Espagnol, anglais, portugais et français. Les consignes sont dites à voix haute : on peut jouer avant de bien savoir lire.",
    f3t: "Sûr pour les enfants", f3: "Sans publicité, sans achats, sans comptes et sans données personnelles. Les progrès restent sur l'appareil.",
    f4t: "Espace parents", f4: "Suis les progrès de chaque enfant : parties, étoiles, jours joués et séries. Tu peux aussi ouvrir tous les niveaux.",
    f5t: "Sur tous les écrans", f5: "Téléphone, tablette ou ordinateur. On peut l'installer comme une application et jouer sans internet.",
    f6t: "Étoiles et badges", f6: "Chaque partie terminée rapporte des étoiles, et il y a des badges pour les séries et pour chaque type de jeu terminé.",
    tPersonajes: "Les personnages", pMorita: "une mûre très joyeuse", pLeo: "un petit lion courageux", pMar: "une étoile de mer", pGarin: "un petit détective", pLoky: "le chiot de la famille",
    tEmpezar: "Pour commencer",
    e1t: "Ouvre Mate Fam", e1: "Touche « Jouer ». Ça marche dans le navigateur du téléphone, de la tablette ou de l'ordinateur.",
    e2t: "Choisis qui joue", e2: "Dans « Mon profil », chaque enfant choisit son personnage et garde ses propres progrès.",
    e3t: "À toi de jouer !", e3: "Choisis un jeu, écoute la consigne et réponds en touchant ou en faisant glisser.",
    instalarT: "📲 Installe-le comme une application",
    instalarIOS: "<b>iPhone ou iPad :</b> ouvre Mate Fam dans Safari et touche Partager → Sur l'écran d'accueil.",
    instalarAndroid: "<b>Android :</b> ouvre Mate Fam dans Chrome, touche le menu ⋮ puis Installer l'application.",
    instalarOffline: "<b>Sans internet :</b> dans le jeu, va dans Réglages → Jouer sans internet et touche « Télécharger tous les jeux » une fois.",
    pronto: "Bientôt sur Google Play et l'App Store.",
    tPadres: "Pour les parents et les enseignants",
    padres1: "Mate Fam accompagne ce que les enfants apprennent dans les premières années de l'école primaire : compter, reconnaître les nombres, savoir quel nombre vient avant et après, et résoudre des additions et des soustractions en ligne et en colonnes.",
    padres2: "Le guide explique tout pas à pas : comment les niveaux se débloquent, l'espace parents, les réglages et des conseils pour accompagner l'enfant.",
    verGuia: "📘 Lire le guide pour les parents", verPrivacidad: "🔒 Confidentialité",
    autor: "Auteur du jeu et création des personnages : Edgar Vargas", voces: "Voix des personnages créées avec ElevenLabs.",
    privacidad: "Confidentialité", guia: "Guide pour les parents" }
};

const IDIOMAS = ["es", "en", "pt", "fr"];
function idiomaInicial() {
  const q = new URLSearchParams(location.search).get("l");
  if (IDIOMAS.includes(q)) return q;
  try { const g = localStorage.getItem("mf.sitio.idioma"); if (IDIOMAS.includes(g)) return g; } catch (_) {}
  const n = (navigator.language || "es").slice(0, 2);
  return IDIOMAS.includes(n) ? n : "es";
}

function mostrar(L) {
  const t = { ...T[L], ...VIDEOS[L] };
  document.documentElement.lang = L;
  document.title = t.titulo;
  for (const e of document.querySelectorAll("[data-t]")) {
    const v = t[e.dataset.t];
    if (v === undefined) continue;
    if (v.includes("<b>")) e.innerHTML = v; else e.textContent = v;   // solo textos propios de este archivo
  }
  for (const b of document.querySelectorAll(".idiomas button")) b.setAttribute("aria-pressed", String(b.dataset.l === L));
  for (const a of document.querySelectorAll("[data-juego]")) a.href = JUEGO;
  for (const a of document.querySelectorAll("[data-guia]")) a.href = `${JUEGO}instructivo.html?l=${L}`;
  for (const a of document.querySelectorAll("[data-privacidad]")) a.href = `${JUEGO}privacidad.html`;
  const sufijo = L === "es" ? "" : "-" + L;
  document.getElementById("categorias").innerHTML = CATEGORIAS.map(c => {
    const [nombre, desc] = c[L];
    return `<article class="categoria" style="--color:${c.color}"><img src="img/${c.img}" alt="" loading="lazy">` +
      `<div><h3>${nombre}</h3><p>${desc}</p><div class="lista">` +
      c.juegos.map((j, i) => `<figure class="juego"><img src="img/previa-${j}${sufijo}.jpg" alt="" loading="lazy">` +
        `<small>${PASO[L](i + 1)}</small>${JUEGOS[j][L]}</figure>`).join("") +
      `</div></div></article>`;
  }).join("");
  mostrarPublicidad(L);
  mostrarTiendas(L);
  try { localStorage.setItem("mf.sitio.idioma", L); } catch (_) {}
}
for (const b of document.querySelectorAll(".idiomas button")) b.onclick = () => mostrar(b.dataset.l);
mostrar(idiomaInicial());
