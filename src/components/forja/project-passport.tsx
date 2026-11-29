"use client";
/** Forja IA — Ficha del proyecto (Project Passport): la cabecera del mapa
 * convertida en tarjeta informativa de un vistazo: pila, entrada, núcleo,
 * huérfanos y contadores. Se calcula del mapa (passport.ts), nunca inventada.
 *
 * v4.71.3 Fase 2 (ítem 18): el Chip local se borró — es una copia del de
 * ui-forja; ahora se importa el único y la API nueva (title, tono «acento»).
 */
import { AlertTriangle, DoorOpen, Layers, Share2 } from "lucide-react";
import { buildPassport, passportSumario } from "@/lib/forja/passport";
import type { ProjectMap } from "@/lib/forja/types";
import { Chip } from "./ui-forja";

export function ProjectPassportCard({ map }: { map: ProjectMap | null }) {
  const p = buildPassport(map);
  if (!p) return null;

  return (
    <div className="mx-3 mb-3 rounded-xl border border-border/60 bg-gradient-to-br from-forja-acento/[0.05] to-forja-secundario/[0.04] p-3">
      <div className="flex items-center justify-between gap-2">
        <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
          <Layers className="size-3.5 text-forja-acento" /> Ficha del proyecto
        </p>
        <span className="shrink-0 text-[10px] text-muted-foreground/70">
          {passportSumario(p)}
        </span>
      </div>

      {p.tech.length > 0 && (
        <div className="mt-2 flex flex-wrap gap-1.5">
          {p.tech.map((t) => (
            <Chip
              key={t.name}
              tono="acento"
              title={`Tecnología detectada en ${t.count} archivo(s)`}
              className="max-w-full"
            >
              <Layers className="size-3 shrink-0" />
              <span className="truncate">{t.count > 1 ? `${t.name} ×${t.count}` : t.name}</span>
            </Chip>
          ))}
        </div>
      )}

      <div className="mt-1.5 flex flex-wrap gap-1.5">
        {p.entries.map((e) => (
          <Chip key={e} title="Punto de entrada detectado del proyecto" className="max-w-full">
            <DoorOpen className="size-3 shrink-0" />
            <span className="truncate">Entrada: {e}</span>
          </Chip>
        ))}
        {p.hub && (
          <Chip title="El archivo al que más otros archivos referencian" className="max-w-full">
            <Share2 className="size-3 shrink-0" />
            <span className="truncate">Núcleo: {p.hub}</span>
          </Chip>
        )}
        {p.notesCount > 0 && (
          <Chip title="Notas de memoria del proyecto">
            <span className="text-[10px]">📝</span>
            {`${p.notesCount} nota${p.notesCount === 1 ? "" : "s"}`}
          </Chip>
        )}
        {p.versions > 0 && (
          <Chip title="Versiones del mapa en el historial">
            <span className="text-[10px]">🕓</span>
            {`${p.versions} versión${p.versions === 1 ? "" : "es"}`}
          </Chip>
        )}
        {p.orphans.map((o) => (
          <Chip
            key={o}
            tono="aviso"
            title="Nadie enlaza a esta página y ella no enlaza a ninguna otra — quizá sobra o falta un enlace"
            className="max-w-full"
          >
            <AlertTriangle className="size-3 shrink-0" />
            <span className="truncate">Huérfana: {o}</span>
          </Chip>
        ))}
      </div>
    </div>
  );
}
