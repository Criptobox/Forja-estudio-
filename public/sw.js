/* Forja IA — Service Worker
 * Estrategia (v5): todo network-first con fallback a caché.
 * Así las actualizaciones de la app llegan siempre al instante y sin
 * quedarnos con CSS/JS viejos; offline se usan las copias cacheadas.
 *
 * v5 (3.34.0): bump de VERSION para forzar la desactivación del SW v4
 * que cacheó los chunks del bundle viejo en algunos navegadores y no
 * los soltaba aunque el servidor tuviera el nuevo. Con v5, el activate
 * borra todo lo que no empiece por el prefijo de VERSION vigente (ver abajo).
 *
 * v8 (4.26.0): rebrand a Forja IA — nuevo prefijo de VERSION a propósito,
 * para que el logo y los iconos viejos cacheados no sobrevivan al cambio
 * de marca en ningún navegador.
 *
 * v9 (4.69.0): se vio en un móvil el panel «Creando…» nuevo pintado SIN su
 * CSS (JS nuevo, hoja de estilos vieja). Cambiar el prefijo borra todas las
 * copias del v8 al activarse, así que nada de la copia anterior sobrevive.
 *
 * v10 (4.72.0, auditoría ítem 23): LRU en la caché. Antes cada deploy dejaba
 * sus chunks viejos en la caché y solo un bump manual de VERSION los
 * purgaba (v5, v8 y v9 existieron por eso): en un móvil de uso diario la
 * caché crecía sin tope. Los chunks de Next ya llevan hash de contenido en
 * el nombre, así que el asset nuevo nunca colisiona con el viejo — lo que
 * faltaba es EVICTAR el sobrante. Ahora la caché se cap a MAX_ENTRADAS: lo
 * menos usado se va solo y el bump manual deja de ser necesario para este
 * problema. El bump de versión a v10 es el último «a propósito»: purga el
 * sobrante acumulado de las cachés v9.
 *
 * v13 (4.83.0): motor Tinta nuevo (botones por sector, ambiente del brief, tema del anfitrión) — purga copias viejas del motor en caché.
 * v14 (4.84.0): motor Tinta nuevo (6 sectores, 7 ambientes más, autoaprendizaje de paletas y sello «forja» en el editor) — purga copias viejas del motor en caché.
* v17 (4.87.0): el equipo de Tinta mide también el toque (controles interactivos <44px en el informe y en las métricas) y el chat descarga el motor en reposo (prefetch en idle, sin save-data/2g).
 * v15 (4.85.0): motor Tinta nuevo (cromo del editor 100 % con el acento vivo del anfitrión: barra inferior, botones, brillos y tinta sobre el acento) — purga copias viejas del motor en caché.
 * v11 (4.81.0): el usuario seguía viendo en su móvil la portada y la barra
 * de acción de la build anterior pese a que el servidor ya servía la nueva
 * («sigue el problema»). Network-first no cubre lo que quedó de un registro
 * anterior a v5, ni las páginas cacheadas mientras el SW dormía. Bump de
 * prefijo: al activarse se borra TODO lo que no sea de esta versión, y la
 * copia que abre el navegador es la que de verdad está en el servidor. */
const VERSION = 'forja-ia-v17';
const PAGE_CACHE = `${VERSION}-pages`;
const PRECACHE = ['/', '/manifest.json', '/icons/icon-192.png', '/icons/icon-512.png'];

/* Tope de entradas en la caché (LRU). Un build de Forja ronda los 60-90
 * assets con hash; 150 da margen para dos builds completos sin rozarlo. */
const MAX_ENTRADAS = 150;

/* Tras meter una respuesta nueva, evacúa lo más viejo hasta quedar en el
 * tope. `cache.keys()` devuelve las entradas por orden de inserción y
 * `cache.put` sobre una clave existente la mueve al final — el orden ES la
 * recencia de uso, así que evacuar por delante es evacuar lo menos usado.
 * Las entradas del precache (shell offline y sus iconos) no se evacúan
 * nunca: son la única vía para abrir la app sin red. */
async function recortarCache(cache) {
  const claves = await cache.keys();
  if (claves.length <= MAX_ENTRADAS) return;
  const protegidas = new Set(PRECACHE.map((u) => new URL(u, self.location.origin).href));
  const evacuables = claves.filter((k) => !protegidas.has(k.href));
  const sobran = evacuables.length - MAX_ENTRADAS;
  for (let i = 0; i < sobran; i++) await cache.delete(evacuables[i]);
}

self.addEventListener('install', (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(PAGE_CACHE);
      await Promise.allSettled(PRECACHE.map((url) => cache.add(new Request(url, { cache: 'reload' }))));
      await self.skipWaiting();
    })()
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(keys.filter((k) => !k.startsWith(VERSION)).map((k) => caches.delete(k)));
      await self.clients.claim();
    })()
  );
});

self.addEventListener('message', (event) => {
  if (event.data === 'skip-waiting') self.skipWaiting();
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  // Nunca interceptar API interna (chat/proxy) ni HMR de desarrollo.
  if (url.pathname.startsWith('/api/')) return;
  if (url.pathname.startsWith('/_next/webpack-hmr')) return;

  // Navegación, assets e iconos: network-first con fallback a caché.
  // (evita quedarnos con CSS/JS de versiones anteriores)
  event.respondWith(
    (async () => {
      const cache = await caches.open(PAGE_CACHE);
      try {
        const res = await fetch(req);
        if (res.ok && (req.mode === 'navigate' || url.origin === self.location.origin)) {
          await cache.put(req, res.clone());
          await recortarCache(cache);
        }
        return res;
      } catch {
        const hit = await cache.match(req, { ignoreSearch: true });
        if (hit) return hit;
        if (req.mode === 'navigate') {
          const shell = await cache.match('/');
          if (shell) return shell;
        }
        return new Response('Offline', { status: 503, headers: { 'Content-Type': 'text/plain' } });
      }
    })()
  );
});
