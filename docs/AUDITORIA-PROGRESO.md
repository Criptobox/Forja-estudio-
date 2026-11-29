# Progreso de la auditoría 360° (v4.71.2 → v4.73.0)

Estado de las 29 acciones del informe de auditoría, en sus tres fases.
Cada commit de esta serie lleva el número de acción (§) en el mensaje.

## Fase 1 — mejoras rápidas · 16/16 completadas

Commit `0467600` (y restos en `0001-*.patch`). Seguridad (CSP, SRI de
Pyodide, mock-llm cerrado en producción, error boundaries), contraste
WCAG AA, objetivos táctiles de 44 px, FAB de fin de streaming, banner de
cuota, migraciones explícitas de zustand, higiene del repo, acentos
conmutables, safe-centering móvil, borrado de código muerto.

## Fase 2 — medio plazo · 9/9 completadas

Commits `a9cc5d1` (ítems 17-21 y 23-25) y `f91bf88` (ítem 22).

| §  | Acción | Estado |
|----|--------|--------|
| 17 | Bóveda por defecto + PIN mínimo de 6 | hecha (`a9cc5d1`) |
| 18 | EstadoPanel en los paneles; Chip duplicado borrado | hecha (`a9cc5d1`) |
| 19 | Acentos conmutables en el Estudio | hecha (`a9cc5d1`) |
| 20 | Paridad móvil desde la hoja Ecosistema | hecha (`a9cc5d1`) |
| 21 | Streaming: texto plano al llegar, resaltado diferido | hecha (`a9cc5d1`) |
| 22 | Cierre del motor v3; API pública solo v4 | hecha (`f91bf88`) |
| 23 | LRU + hash por asset en el service worker | hecha (`a9cc5d1`) |
| 24 | Validación DNI (mod 23) e IBAN (mod 97) en el escudo PII | hecha (`a9cc5d1`) |
| 25 | Arena con votación e historial; imagen con cola y variantes | hecha (`a9cc5d1`) |

## Fase 3 — estructural · 2/4 completadas

| §  | Acción | Estado |
|----|--------|--------|
| 26 | Builds de Repo Studio cerrados fuera de desarrollo | hecha (`029102c`): política `evaluaBuilds` en `api-guard.ts`; en producción la puerta queda cerrada por defecto (503) aunque el código de acceso sea correcto; opt-in para self-host con `FORJA_ENABLE_BUILDS=1` |
| 27 | Historial de sesiones en IndexedDB | hecha (`0b1d421`): almacenamiento híbrido `sesiones-idb.ts`; sesiones en `forja-sesiones` (IDB), ajustes en localStorage, degradación elegante, migración automática |
| 28 | Partir `chat-app.tsx` (~2.8k líneas) por dominios | **pendiente** — refactor puro, sin cambio de comportamiento; planificar por separado |
| 29 | Partir `use-generation.ts` / `sandbox-studio.tsx` en fases | **pendiente** — mismo criterio |

## Verificación de la ronda completa

| Puerta | Resultado |
|--------|-----------|
| `tsc --noEmit` | 0 errores |
| `eslint` | 0 errores (avisos preexistentes documentados) |
| `vitest run` | 3108/3108 (259 ficheros) |
| Playwright (subconjunto persistencia/seguridad/sandbox) | 47/47 |
| `next build` | OK |
| `next start` | home 200 · `/api/version` 4.73.0 · build gate 503 en producción · mock-llm 404 |

Versión de la app: **4.73.0** (Ajustes → Acerca de, `/api/version` y PWA).
