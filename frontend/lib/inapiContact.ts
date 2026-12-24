/** Datos de contacto institucional INAPI (Fase 1 — pantalla Contacto). */

import type { User } from "@/lib/mockData";

export const INAPI_INSTITUTION = {
  name: "Instituto Nacional de Propiedad Industrial (INAPI)",
  rut: "65.999.669-3",
} as const;

export type InapiContactChannel = {
  id: string;
  label: string;
  value: string;
  href?: string;
};

export const INAPI_CONTACT_CHANNELS: InapiContactChannel[] = [
  {
    id: "ubicacion",
    label: "Ubicación",
    value: "Av. Libertador Bernardo O'Higgins 194, Santiago",
    href: "https://maps.google.com/?q=Av.+Libertador+Bernardo+O'Higgins+194,+Santiago",
  },
  {
    id: "telefono",
    label: "Teléfono",
    value: "(56 2) 2 887 0400",
    href: "tel:+56228870400",
  },
  {
    id: "horario",
    label: "Horario telefónico",
    value:
      "Lunes a jueves, 09:00–18:00 hrs. · Viernes, 09:00–17:00 hrs.",
  },
  {
    id: "correo",
    label: "Correo electrónico",
    value: "inapi@inapi.cl",
    href: "mailto:inapi@inapi.cl",
  },
];

/** Destino de consultas sobre la app (no cambia el trámite). */
export const CONSULTA_APP_EMAIL = "inapi@inapi.cl";

/** Plazo de respuesta informado al ciudadano para consultas de la app. */
export const CONSULTA_APP_PLAZO_HABILES = 5;

const CONSULTA_MAX_CHARS = 1500;

export function buildConsultaAppMailto(consulta: string, user: User): string {
  const texto = consulta.trim().slice(0, CONSULTA_MAX_CHARS);
  const subject = `Consulta MiINAPI — ${user.name} — RUT ${user.rut}`;
  const body = [
    "Consulta sobre la aplicación MiINAPI",
    "",
    texto,
    "",
    "— Datos del usuario (cargados desde la sesión; no los escribió en el formulario) —",
    `Nombre: ${user.name}`,
    `RUT: ${user.rut}`,
    `Correo: ${user.email}`,
  ].join("\n");

  return `mailto:${CONSULTA_APP_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

/** @deprecated Usar INAPI_INSTITUTION + INAPI_CONTACT_CHANNELS en UI nueva. */
export const INAPI_CONTACT_LINES = [
  INAPI_INSTITUTION.name,
  `RUT: ${INAPI_INSTITUTION.rut}`,
  `Ubicación: ${INAPI_CONTACT_CHANNELS[0].value}`,
  `Teléfono: ${INAPI_CONTACT_CHANNELS[1].value}`,
  `Horario de atención telefónica: ${INAPI_CONTACT_CHANNELS[2].value}`,
  `Correo electrónico: ${INAPI_CONTACT_CHANNELS[3].value}`,
] as const;
