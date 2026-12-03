# Elo Odonto Clínica

Site institucional em português com navegação por seções, tratamentos, Raio-X Panorâmico, Instagram e direcionamento de agendamento para WhatsApp. Não há formulário nem armazenamento de dados de visitantes.

## Configuração antes de publicar

Em `src/lib/clinic.ts`, informe:

- `whatsapp`: número brasileiro completo, com 55 e DDD, apenas dígitos.
- `address`, `city`, `region`, `postalCode`: endereço confirmado.
- `email`: opcional.
- `cro`: nome do responsável técnico e registro profissional/clínica conforme aplicável.

Enquanto o WhatsApp não estiver configurado, o botão informa a indisponibilidade e oferece o Instagram oficial; nenhum agendamento é simulado. Fotos geradas são conceituais e não representam as instalações reais. Substitua-as por fotos da clínica quando disponíveis.

## Vercel

1. Importe o repositório na Vercel (inclua os arquivos de configuração e o lockfile).
2. Use Node.js 22 e o comando de build `bun run build` (definido em `vercel.json`). O preset Nitro `vercel` produz a saída padrão `.vercel/output` fora do ambiente do editor.
3. Cadastre `VITE_SITE_URL=https://seu-dominio-real` nas variáveis de ambiente. O script `prebuild` usa esse domínio para gerar `public/sitemap.xml` e a linha Sitemap de `public/robots.txt`; a página usa a mesma variável para o link canônico.
4. Confirme contatos, dados regulatórios e endereço antes de publicar.
5. Depois da publicação, confira o botão WhatsApp, Instagram, Maps e `/sitemap.xml` no domínio final.

Não há uso de API exclusiva do editor nem de serviço privado em tempo de execução. Imagens estão no projeto. A publicação efetiva na Vercel exige acesso à sua conta e não foi realizada aqui.

## Desenvolvimento

`bun install` · `bun run dev` · `bun run test`

TanStack Start · React · TypeScript · Tailwind v4.
