This is a CMS website for MU Online private servers compatible with https://github.com/MUnique/OpenMU files.


## Features:

 Character Panel:
 
    * Reset system, can choose at what level to reset, max reset, and the price to reset
    * Add Stats
    * ClearPk, can choose the price in zen
    * Reset Stats, can choose the price in zen

**Account Panel:**

    * Change Password

**Rankings:**

    * Top Reset, level, master level
    * Top Killers
    * Top Guilds
    * Online Players

**Server Statistics:**

    * Show server status
    * Show how many players are online

**Register new Account**

**Downlaod Section**

**Info section**

**News Section**

**Terms and Conditions**


## Getting Started

Inside the .env set your postgres username / password / url
DATABASE_URL="postgresql://username:password@localhost:5432/openmu"
Then in the same .env set the GAMESERVER_URL

Now, run the development server:

```bash
npm i
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.





## Portal Mekka MU

A home serve o portal em `/`. O botão Jogar é um link normal para `/game`, servido pelo cliente existente. As páginas públicas são `/info`, `/events`, `/vip`, `/guides`, `/ranking`, `/login` e `/register`. A sessão do portal abre `/account`.

Para testar localmente, instale com `npm ci`, configure as variáveis abaixo e execute `npm run dev`. O login e o ranking exigem um PostgreSQL de teste com o esquema atual do OpenMU. O cadastro deve apontar para uma instância de teste do serviço existente, com o gatilho `welcome_bronze` instalado.

| Variável | Valor |
| --- | --- |
| `DATABASE_URL` | Conexão do OpenMU com acesso de leitura apenas às colunas usadas em `lib/auth.ts`, `lib/ranking.ts`, `lib/accountOverview.ts` e `lib/serverFacts.ts`. |
| `NEXTAUTH_URL` | Origem do portal, incluindo porta no teste local. |
| `NEXTAUTH_SECRET` | Segredo aleatório exclusivo do ambiente. |
| `MEKKA_REGISTER_ORIGIN` | Origem do serviço de cadastro para teste local. |
| `MEKKA_GAME_API_ORIGIN` | Origem interna do OpenMU com `/api/world-activities/0`, para ler chefes e fases ao vivo. |
| `MEKKA_GAME_ORIGIN` | Origem do jogo para testar o link `/game` fora do proxy. |

No domínio público, o Caddy deve encaminhar ao portal as rotas acima, `/home`, `/guides/*`, `/mobile`, `/account`, `/api/auth/*`, `/_next/*`, `/robots.txt`, `/sitemap.xml` e a imagem da marca. A rota `/` com Upgrade WebSocket continua no jogo. `/game`, os arquivos do cliente, `/api/register` e `/api/market/*` seguem no encaminhamento existente. Defina `MEKKA_TRUST_PORTAL_PROXY=1` e sobrescreva `X-Mekka-Client-IP` no Caddy com o endereço do cliente. O callback de login limita tentativas por IP nessa configuração. Use um segredo exclusivo e mantenha o PostgreSQL e a porta do portal na rede interna.

O Caddy também deve aplicar a detecção mobile de `deploy/browser-local/Caddyfile` antes dos rewrites do Babylon. No domínio público, use `/mobile` como destino do redirecionamento em vez do endereço local. O teste deve cobrir `/game` com User-Agent de celular, com `Sec-CH-UA-Mobile: ?1` e com um User-Agent de desktop.

O portal usa a preferência do navegador (PT, EN ou ES) em URLs sem idioma e inglês como fallback. A escolha no menu é salva no navegador. O sitemap lista as versões rastreáveis `?lang=pt|en|es` com links alternativos por idioma. As versões indexáveis da home usam `/home?lang=…`. Na publicação, confirme que `https://mekkamu.online/robots.txt` e `https://mekkamu.online/sitemap.xml` retornam HTTP 200 no domínio público antes de enviar o sitemap ao Google Search Console.
