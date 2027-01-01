// The share page (get.html) in Spanish, for a browser set to Spanish. A text that isn't here stays in English: when one changes in get.html or get.js, change it here too.
(() => {
  if (!/^es\b/i.test(navigator.language || "") && location.search !== "?es") return;
  const WORDS = {
    "Welcome to FlickMaster": "Te damos la bienvenida a FlickMaster",
    "A media and IPTV player for all your movies, videos and live TV. The last app you'll ever need.": "Un reproductor multimedia e IPTV para todas tus películas, videos y TV en vivo. La última app que vas a necesitar.",
    "These add-ons were shared with you": "Te compartieron estos complementos", "This add-on was shared with you": "Te compartieron este complemento",
    "Step 1:": "Paso 1:", "Step 2:": "Paso 2:", "Get the app.": "Descarga la app.", "Get the app. It's for Android phones and TVs.": "Descarga la app. Es para teléfonos y TV con Android.",
    "Get FlickMaster, if you don't have it yet.": "Descarga FlickMaster, si aún no lo tienes.", "Get FlickMaster, if you don't have it yet. It's for Android phones and TVs.": "Descarga FlickMaster, si aún no lo tienes. Es para teléfonos y TV con Android.",
    "Download APK": "Descargar APK", "Download FlickMaster": "Descargar FlickMaster", "How to install": "Cómo instalarla",
    "Get these add-ons": "Obtener estos complementos", "Get this add-on": "Obtener este complemento",
    "Once it's installed, come back here and tap this.": "Cuando esté instalada, vuelve aquí y toca esto.",
    "Open this same link on your Android phone to get the add-on. Only have a TV? See How to install.": "Abre este mismo enlace en tu teléfono Android para obtener el complemento. ¿Solo tienes una TV? Mira Cómo instalarla.",
    "Open this same link on your Android phone to get the add-ons. Only have a TV? See How to install.": "Abre este mismo enlace en tu teléfono Android para obtener los complementos. ¿Solo tienes una TV? Mira Cómo instalarla.",
    "App didn't open?": "¿No se abrió la app?", "Copy the link": "Copia el enlace", "Copied": "Copiado", "Copy it from the address bar": "Cópialo de la barra de direcciones",
    ", then paste it in FlickMaster: Account, Video sources, From a web address.": " y pégalo en FlickMaster: Cuenta, Fuentes de video, Desde una dirección web.",
    "Nothing opened? Make sure you have the newest version of the app.": "¿No se abrió nada? Comprueba que tengas la versión más reciente de la app.",
    "Add-ons were shared with you too": "También te compartieron complementos", "The add-ons didn't make it": "Los complementos no llegaron",
    "This browser is too old to show them, but the app can open them.": "Este navegador es muy antiguo para mostrarlos, pero la app puede abrirlos.",
    "Part of this link is missing or damaged. Ask for the add-ons as a file instead.": "Falta una parte de este enlace o está dañada. Pide los complementos como archivo.",
    "Only install add-ons from people you trust. FlickMaster didn't make or check these.": "Instala solo complementos de personas de confianza. FlickMaster no los hizo ni los revisó.", "Report an add-on": "Reportar un complemento",
    "An add-on": "Un complemento", "Get it on your phone and TV": "Instálala en tu teléfono y tu TV", "First, your phone": "Primero, tu teléfono",
    "Download it": "Descárgala", "Tap here to download": "Toca aquí para descargar", ". On a computer? Open this page on your phone first.": ". ¿En una computadora? Abre primero esta página en tu teléfono.",
    "On an iPhone, with an Android TV?": "¿Tienes un iPhone y una Android TV?", "Jump here": "Ve aquí",
    "Install unknown apps": "Apps desconocidas", "Allow from": "Permitir de", "this source": "esta fuente", "Allow it once": "Permítelo una vez",
    "Open the file. The first time, Android asks to allow your browser. Switch it on and go back.": "Abre el archivo. La primera vez, Android pide permiso para tu navegador. Actívalo y regresa.",
    "Do you want to": "¿Quieres instalar", "install this app?": "esta app?", "Cancel": "Cancelar", "Install": "Instalar", "Tap": "Toca", ", then open FlickMaster.": " y luego abre FlickMaster.",
    "Unknown app": "App desconocida", "More details": "Más detalles", "Install anyway": "Instalar igual", "If Android warns you": "Si Android te avisa",
    "It does that for apps from outside the Play Store. If it offers a scan, let it scan. If it says the app is unknown, tap": "Lo hace con las apps que no vienen de Play Store. Si ofrece analizarla, acepta. Si dice que la app es desconocida, toca", ", then": " y luego",
    "Then send it to your TV": "Luego envíala a tu TV",
    "No USB stick and no typing addresses with a remote. A free app called Send files to TV passes the file across your Wi-Fi.": "Sin memoria USB y sin escribir direcciones con el control remoto. Una app gratis llamada Send files to TV pasa el archivo por tu Wi-Fi.",
    "Get Send files to TV": "Instala Send files to TV", "from the Play Store on both your phone and your TV.": "desde Play Store en tu teléfono y en tu TV.",
    "TV: choose Receive": "TV: elige Receive", "Connect both to the same Wi-Fi, open the app on both, and pick": "Conecta ambos a la misma red Wi-Fi, abre la app en los dos y elige", "on the TV.": "en la TV.",
    "Downloads": "Descargas", "Phone: choose Send": "Teléfono: elige Send", ", pick the FlickMaster file from Downloads, then pick your TV.": ", elige el archivo de FlickMaster en Descargas y luego elige tu TV.",
    "Do you want to install this?": "¿Quieres instalar esto?", "TV: install it": "TV: instálala", "Open the file on the TV and choose": "Abre el archivo en la TV y elige", ". If it asks, allow Send files to TV to install apps.": ". Si lo pide, permite que Send files to TV instale apps.",
    "Open flickmaster.pages.dev in your TV's browser and download the app there. Or copy the file to a USB stick and open it on the TV.": "Abre flickmaster.pages.dev en el navegador de tu TV y descarga la app ahí. O copia el archivo a una memoria USB y ábrelo en la TV.",
    "Add-ons on the TV:": "Complementos en la TV:", "in FlickMaster on the TV, open Account,": "en FlickMaster en la TV, abre Cuenta,", "Video sources": "Fuentes de video", "From a web address": "Desde una dirección web", "Type it on your phone": "Escribirlo en tu teléfono",
    ". Scan the code, paste this page's link and press": ". Escanea el código, pega el enlace de esta página y presiona", "Send to TV": "Enviar a la TV", ". Then choose": ". Luego elige",
    "Lost the file? In FlickMaster on your phone, open Account,": "¿Perdiste el archivo? En FlickMaster en tu teléfono, abre Cuenta,", "Share": "Compartir", "Share app to my TV": "Compartir la app con mi TV", "Save the app file": "Guardar el archivo de la app",
    "One evening.": "Una noche.", "You'll know.": "Y lo sabrás.", "Put it on your phone and your TV, turn on Clear voice and play something.": "Ponla en tu teléfono y tu TV, activa Voz clara y reproduce algo.",
    "The add-ons are in the link itself. We don't receive them or keep them.": "Los complementos están en el propio enlace. No los recibimos ni los guardamos.",
    "Home": "Inicio", "Features": "Funciones", "Our story": "Nuestra historia", "Why FlickMaster?": "¿Por qué FlickMaster?", "Quiet dialogue, loud action": "Diálogos bajos, acción fuerte", "Terms of use": "Términos de uso", "Privacy": "Privacidad", "Contact": "Contacto",
  };
  const KINDS = { "Video source": "Fuente de video", "Live TV": "TV en vivo", "Catalogue": "Catálogo", "Subtitles": "Subtítulos", "Ratings": "Calificaciones", "Parents guide": "Guía para padres", "Title details": "Información de títulos", "Finds add-ons": "Encuentra complementos", "Add-on": "Complemento" };
  const own = (list, s) => Object.hasOwn(list, s) ? list[s] : null;
  const spanish = (s) => own(WORDS, s) || s.replace(/^These (\d+) add-ons were shared with you$/, "Te compartieron estos $1 complementos").replace(/^Download version (.+)$/, "Descargar versión $1").replace(/^Download APK (.+)$/, "Descargar APK $1");
  function say(node) {
    if (node.nodeType === 1) { if (!/^(SCRIPT|STYLE|TEXTAREA)$/.test(node.tagName)) node.childNodes.forEach(say); return; }
    if (node.nodeType !== 3) return;
    const all = node.data, s = all.trim(), up = node.parentElement; if (!s || !up) return;
    let to = s;
    // An add-on's name is its maker's. Under it: what it does, and who made it.
    if (up.closest(".addons")) { if (up.tagName === "SMALL") to = s.replace(/^(.+?)(?:, by (.+))?$/, (m, kind, by) => (own(KINDS, kind) || kind) + (by ? ", de " + by : "")); }
    // "Install Send files to TV from…" is a sentence, not the button.
    else to = s === "Install" && up.tagName === "P" ? "Instala" : spanish(s);
    if (to === s) return;
    node.data = all.slice(0, all.indexOf(s)) + to + all.slice(all.indexOf(s) + s.length);
  }
  document.documentElement.lang = "es";
  document.title = spanish(document.title);
  say(document.body);
  new MutationObserver((changes) => changes.forEach((c) => { if (c.type === "characterData") say(c.target); else c.addedNodes.forEach(say); })).observe(document.body, { childList: true, characterData: true, subtree: true });
})();
