# Compasso — análise empresarial multicultural

Site para empreendedores fazerem análise completa do negócio: diagnóstico em 8 fases, radar de maturidade, plano de ação e uma biblioteca viva de conceitos — dos clássicos de mercado (Porter, Ansoff, Canvas, Lean) às estratégias chinesas, japonesas, árabes, russas, indianas, alemãs, israelenses, nórdicas, africanas e brasileiras, sempre **complementares**, empilhadas por fase.

## Links

| O quê | URL | Estado |
|---|---|---|
| **Site ao vivo (público)** | https://brasil-01.github.io/compasso/ | ✅ no ar |
| Repositório GitHub | https://github.com/brasil-01/compasso | ✅ público, branch `main` |
| Vercel — produção | https://compasso-woad.vercel.app | ✅ READY, porém com *Vercel Authentication* ligada (pede login) |
| Vercel — alias do branch | https://compasso-git-main-scorpioos1.vercel.app | ✅ |
| Supabase | projeto `compasso-hub` (`chicmxcqfncacukngpjt`, sa-east-1) | ✅ ACTIVE_HEALTHY |
| Preview local | servidor na porta 8000 do workspace | ✅ |

> **Sobre a Vercel:** o deploy está pronto e o projeto já está ligado ao repositório. O time `scorpioos1` tem *Deployment Protection → Vercel Authentication* ativo em todos os deployments (`all_except_custom_domains`), então qualquer `*.vercel.app` pede login. Para abrir ao público: **Vercel → projeto compasso → Settings → Deployment Protection → Vercel Authentication → Disabled**. Um domínio próprio também ignora essa proteção.

## O que está construído

| Peça | Onde | Estado |
|---|---|---|
| App (arquivo único, autocontido, 75 KB) | `index.html` | ✅ testado desktop e mobile |
| Build para hospedagem | `dist/` (casca + `app.css` + `app.js`) | ✅ |
| Banco | Supabase `compasso-hub` | ✅ |
| Tabelas + RLS + políticas | `conceitos`, `conceito_versoes`, `contribuicoes`, `analises` | ✅ |
| Biblioteca semeada | 40 conceitos, 12 tradições, fases 0–7 | ✅ |
| Assets no bucket `site` | `app.css`, `app.js` | ✅ |
| Deploy Vercel + GitHub Pages | produção READY / Pages no ar | ✅ |

## Estrutura

```
estrategia-hub/
├── index.html          ← build único (é o site; abre em qualquer navegador)
├── dist/               ← build para hospedagem
│   ├── index.html      ← casca que carrega app.css + app.js
│   ├── app.css         ← estilos
│   └── app.js          ← markup + lógica + dados
├── src/
│   ├── layout.html     ← head, CSS e header
│   ├── views.html      ← markup das 6 telas
│   ├── app.js          ← lógica (fases, perguntas, radar, biblioteca, histórico)
│   └── shell.html      ← casca do deploy
├── conceitos.json      ← biblioteca (fonte de verdade; espelha a tabela public.conceitos)
├── migracao.sql        ← schema completo + seed (rodar em outro projeto = mesmo banco)
├── build.py            ← gera index.html e dist/
└── README.md
```

Editar: mexa em `src/` ou `conceitos.json`, rode `python3 build.py`, e faça commit — o GitHub Pages e a Vercel republicam sozinhos.

## O que o site faz

1. **Início** — proposta, 11 tradições culturais, as 8 fases.
2. **Diagnóstico** — ikigai em 4 campos + 24 perguntas ponderadas (escala de evidência 0–4: não existe → informal → parcial → documentado → medido). Progresso salvo no navegador.
3. **Radar & plano** — índice 0–100, radar SVG das 8 fases, faixa de maturidade, as 3 fases mais frágeis com 3 conceitos e o primeiro passo de cada. Histórico com variação.
4. **12 pontos** — checklist das 12 dimensões que um negócio precisa analisar (propósito, mercado, concorrência, clientes, oferta, receita, custos/caixa, operação, pessoas, negociação, riscos, inovação).
5. **Conceitos** — 40 conceitos filtráveis por cultura, com busca, aplicação prática, maturidade (experimental/beta/validado) e ligações "complementa".
6. **Evolução** — histórico local com exportação JSON, changelog do método e formulário que grava propostas na tabela `contribuicoes` do Supabase.

## Modelo de dados (Supabase)

- `conceitos` — biblioteca versionada (`versao`, `maturidade`, `complementa text[]`), leitura pública.
- `conceito_versoes` — histórico de cada mudança de conceito (jsonb).
- `contribuicoes` — propostas da comunidade (insert público; leitura só das aprovadas → moderação).
- `analises` — snapshot opcional de diagnósticos (insert público).

Chave usada no front: `sb_publishable_6Cl3…` (leitura pública + insert em `contribuicoes`/`analises`).

## Próximos passos sugeridos

1. Moderação das contribuições (tela simples ou Google Sheets alimentado pela tabela `contribuicoes`).
2. Comparador "mesma fase por 3 culturas" (já anunciado no changelog como próximo).
3. Login opcional (Supabase Auth) para sincronizar histórico entre dispositivos, em vez de `localStorage`.
4. Trigger que grava em `conceito_versoes` a cada update de conceito.
5. Domínio próprio (compasso.app.br?) apontado para a Vercel — resolve a proteção de login de uma vez.

> Conteúdo educacional. Uso ético: estratagemas competitivas são dirigidas ao concorrente e ao mercado, nunca ao cliente — a transparência (amanah) tem precedência.
