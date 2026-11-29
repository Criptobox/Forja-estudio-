# Ideas de diseño — qué se aplicó y qué viene

Lista de ideas de mejora del diseño de la propia app (no del motor), con el
criterio que se usa para decidir: **coherencia con el sistema de tokens
primero**, luego accesibilidad, luego micro-interacciones. Cada idea aplicada
lleva su versión; el backlog está ordenado por relación esfuerzo/impacto.

## Aplicadas — v4.74.0 (pulido visual)

1. **Sombras que siguen al acento.** Los tres sitios que iluminaban con
   violeta fijo (botón de enviar, botón «Nueva conversación», burbuja del
   usuario) son de la época en que el acento no era conmutable: con esmeralda
   o ámbar, la luz de debajo contaba otra historia. Ahora hay dos utilidades,
   `.sombra-acento` y `.sombra-acento-suave`, pintadas con `color-mix` del
   `--forja-acento` vivo. Vigilado por `tests/unit/pulido-visual.test.ts`.
2. **Anillo de foco unificado.** Solo `.forja-tab` tenía foco propio: el resto
   de controles dependía del outline por defecto de cada navegador. Ahora el
   teclado recibe en TODOS los controles un anillo de 2 px del acento con
   offset de 2 px (`:where(...):focus-visible`, especificidad cero para no
   pisar focos propios). El clic no lo ve. WCAG 2.4.7 por el camino.
3. **Halo de presencia detrás de la mascota.** La escena de bienvenida era
   plana: la Chispa flotaba sobre fondo liso. Un radial estático del acento
   (`.chispa-escenario::before`, 13 % de intensidad, cero animación) da
   profundidad en claro y en oscuro sin coste en `prefers-reduced-motion`.
4. **Bocadillo con acento.** El «¿Creamos algo? ✨» era el único elemento de
   la escena que ignoraba el tema de color; su borde se tiñe ahora del acento.
5. **`color-scheme` por tema.** Scrollbars, selects y autofill nativos se
   pintan según claro/oscuro en vez de salir siempre claros en el tema
   obsidiana.

## Backlog — ordenado por impacto/esfuerzo

6. **Acento también en la aurora** (`layout.tsx` + `.aurora`): la capa de
   fondo tiene tonos fijos; mezclarlos 20 % con el acento haría que el
   ambiente entero cambiara de humor con el tema. Barato, visible.
7. **Densidad conmutable (cómodo / compacto)**: un token `--densidad` que
   reduzca el padding de burbujas y filas en pantallas grandes. La app ya
   guarda preferencias en el store; es añadir una y una clase en `<html>`.
8. **Transición suave al cambiar de acento**: `transition: background-color
   .25s, color .25s` en `:root` al conmutar `data-accent` — hoy el cambio es
   un salto seco. Requiere cuidado con el rendimiento (transición global).
9. **Jerarquía tipográfica de los paneles**: los diálogos (Ajustes, Skills,
   Bóveda) mezclan títulos de 4 tamaños distintos. Unificar a una escala de 3
   (título / sección / cuerpo) con los tokens existentes.
10. **Estado vacío de las listas secundarias** (radar, gasto, fallos): hoy
    texto simple; añadir la mini-Chispa en su estado quieto
    (`.chispa--quieta` ya existe) da personalidad sin ruido.
11. **Modo lectura del chat**: pulsación larga en un mensaje → burbuja a ancho
    completo y tipografía de lectura. Es CSS + una clase, sin tocar el flujo.
12. **Movimiento de entrada del canvas del Estudio**: las pantallas del
    proyecto entran de golpe; un `panel-in` escalonado (la utilidad ya existe)
    las haría llegar «montadas».

## Reglas del juego (no negociables en ninguna idea futura)

- Todo color nuevo sale de tokens (`--forja-acento/...`), nunca hex suelto:
  hay 6 acentos + personalizado, y un hex fijo los rompe (así pasaron las 3
  sombras violeta).
- `prefers-reduced-motion` apaga cualquier animación decorativa nueva el día
  que se escribe, no «después».
- 320 px es el suelo: si una idea no cabe a 320 px, no entra.
- Contraste AA medido (funciones de `design-tokens.ts`), no a ojo.
