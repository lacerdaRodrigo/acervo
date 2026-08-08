// Núcleo — versão do app.
//
// O valor real é inlinado no build pelo `next.config.ts`, a partir do
// `package.json`. Fora de um build do Next (Vitest, por exemplo) a variável
// não existe — daí o fallback "dev", que evita renderizar "vundefined" na UI.

/** Versão do app, no formato `1.0.0`. Fora de um build do Next, `"dev"`. */
export const VERSAO = process.env.NEXT_PUBLIC_VERSAO ?? "dev";
