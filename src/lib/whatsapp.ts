// src/lib/whatsapp.ts
export const BRAND_NAME = "ParaSiempre Tech";
export const WHATSAPP_INTL = "5493884883844"; // +54 9 388 488 3844

// Mensaje breve, humano y profesional (para navbar/footer/botón flotante)
export const DEFAULT_WPP_SHORT =
  `Hola ${BRAND_NAME} 👋 Quiero hablar sobre un proyecto de software. ` +
  `¿Podemos coordinar una llamada breve?`;

// Mensaje largo (se puede usar desde formularios o CTAs con más contexto)
export function buildWhatsappMessage(opts?: {
  name?: string;
  email?: string;
  idea?: string; // “Sitio web”, “App”, “Automatización”, etc.
  presupuesto?: string;
  plazo?: string;
  fuente?: string; // “Navbar”, “Footer”, “Hero”, “Formulario”, etc.
}) {
  const { name, email, idea, presupuesto, plazo, fuente } = opts || {};
  return [
    `Hola ${BRAND_NAME} 👋`,
    `Me gustaría conversar sobre un proyecto de software.`,
    idea ? `Idea/objetivo: ${idea}.` : "",
    presupuesto ? `Presupuesto estimado: ${presupuesto}.` : "",
    plazo ? `Plazo objetivo: ${plazo}.` : "",
    name ? `Soy ${name}.` : "",
    email ? `Mi email es ${email}.` : "",
    `¿Podemos coordinar una llamada breve?`,
    fuente ? `Fuente: ${fuente}.` : "",
  ]
    .filter(Boolean)
    .join(" ");
}

export const whatsappLink = (text?: string) =>
  `https://wa.me/${WHATSAPP_INTL}${
    text ? `?text=${encodeURIComponent(text)}` : ""
  }`;

// Atajos listos
export const whatsappLinkDefault = () => whatsappLink(DEFAULT_WPP_SHORT);
export const whatsappLinkFrom = (source: string) =>
  whatsappLink(DEFAULT_WPP_SHORT + ` Fuente: ${source}.`);
