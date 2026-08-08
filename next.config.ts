import type { NextConfig } from "next";
import pacote from "./package.json";

const nextConfig: NextConfig = {
  // A versão exibida na UI nasce do `package.json` — fonte única, incrementada
  // automaticamente pelo workflow `versao.yml` a cada PR (ver
  // docs/07-deploy/01-ambientes-e-pipeline.md, seção 9). Declarar aqui em `env`
  // faz o Next **inlinar o literal no bundle durante o build**: não é uma
  // variável lida em runtime, é o valor do commit que a Vercel compilou. Por
  // isso o número no rodapé identifica exatamente o deploy que está no ar.
  env: {
    NEXT_PUBLIC_VERSAO: pacote.version,
  },
};

export default nextConfig;
