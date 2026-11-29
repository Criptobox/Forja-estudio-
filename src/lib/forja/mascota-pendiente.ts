/** Forja IA — Selección de asistente PENDIENTE de confirmar (flujo de la
 * referencia del usuario: tocas una mascota en el selector, el diálogo se
 * cierra y la cápsula «Cancelar / Usar en mi chat» aparece en la BARRA DE
 * ACCIÓN del chat, entre «Tu idea» y «Proyectos»).
 *
 * Es estado transitorio de sesión (sin persistir): si recargas, no hay nada
 * pendiente de confirmar — que es justo lo que se espera de un «pendiente». */

import { create } from "zustand";

interface EstadoMascotaPendiente {
  /** id de la mascota elegida y aún NO aplicada; null = nada pendiente */
  id: string | null;
  /** marca o desmarca la selección pendiente (null para desmarcar) */
  poner: (id: string | null) => void;
}

export const useMascotaPendiente = create<EstadoMascotaPendiente>((set) => ({
  id: null,
  poner: (id) => set({ id }),
}));
