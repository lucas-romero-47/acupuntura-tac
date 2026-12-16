"use client";

import { useState } from "react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Chips } from "@/components/ui/Chips";
import { asistente } from "@/content/cierre";
import { primaryAction, site } from "@/content/site";
import { turnoMessage, whatsappUrl, type Turno } from "@/lib/whatsapp";

const field =
  "min-h-11 w-full rounded-btn border border-inv-hairline bg-inv-surface px-3 text-body text-inv-ink focus-visible:outline-inv-ink";
const fieldLabel = "mb-1.5 block text-small text-inv-muted";

export function AsistenteTurno() {
  const [turno, setTurno] = useState<Turno>({ nombre: "", motivo: "", visita: "", franja: "" });
  const set = (patch: Partial<Turno>) => setTurno((t) => ({ ...t, ...patch }));

  return (
    <form aria-label={asistente.label} onSubmit={(e) => e.preventDefault()} className="mt-8 flex flex-col gap-5">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="turno-motivo" className={fieldLabel}>
            {asistente.motivo.label}
          </label>
          <select id="turno-motivo" value={turno.motivo} onChange={(e) => set({ motivo: e.target.value })} className={field}>
            <option value="">{asistente.motivo.placeholder}</option>
            {asistente.motivo.opciones.map((o) => (
              <option key={o.label} value={o.frase}>
                {o.label}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="turno-nombre" className={fieldLabel}>
            {asistente.nombre}
          </label>
          <input
            id="turno-nombre"
            type="text"
            autoComplete="given-name"
            value={turno.nombre}
            onChange={(e) => set({ nombre: e.target.value })}
            className={field}
          />
        </div>
        <Chips
          name="turno-visita"
          legend={asistente.visita.legend}
          opciones={asistente.visita.opciones}
          value={turno.visita}
          onChange={(visita) => set({ visita })}
        />
        <Chips
          name="turno-franja"
          legend={asistente.franja.legend}
          opciones={asistente.franja.opciones}
          value={turno.franja}
          onChange={(franja) => set({ franja })}
        />
      </div>
      <div>
        <ButtonLink href={whatsappUrl(site.contact.whatsappNumber, turnoMessage(turno))} tone="dark" external className="w-full sm:w-auto">
          {primaryAction}
        </ButtonLink>
      </div>
    </form>
  );
}
