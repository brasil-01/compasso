# Compasso — análise empresarial multicultural

MVP funcional do site: diagnóstico em 8 fases, radar de maturidade, plano de ação e biblioteca viva de conceitos de análise (clássicos de mercado + estratégias chinesas, japonesas, árabes, russas, indianas, alemãs, israelenses, nórdicas, africanas e brasileiras).

## O que já está no ar

| Peça | Onde | Estado |
|---|---|---|
| App (arquivo único, autocontido) | `index.html` (74 KB) | ✅ pronto e testado |
| Preview rodando | servidor local na porta 8000 do workspace | ✅ |
| Banco do projeto | Supabase `compasso-hub` (`chicmxcqfncacukngpjt`, sa-east-1) | ✅ ACTIVE_HEALTHY |
| Tabelas + RLS + políticas | `public.conceitos`, `conceito_versoes`, `contribuicoes`, `analises` | ✅ criadas |
| Biblioteca semeada | 40 conceitos, 12 tradições, fases 0–7 | ✅ |
| Assets para deploy | bucket `site`: `app.css`, `app.js` | ✅ (HTML não é servido pelo Supabase — gateway força `text/plain`) |
| Projeto Vercel | `compasso` (`prj_HHcvE7GpN18kufQafvbbG9Sf4FF2`) | ⚠️ criado, primeiro deploy pendente |

O primeiro deploy pela API exige o objeto `projectSettings` no payload, e o conector só aceita string/null — a Vercel rejeita. Para publicar, basta um comando (abaixo).

## Estrutura

```
estrategia-hub/
├── index.html          ← build único (é o site; abre em qualquer navegador)
├── dist/               ← build para hospedagem
│   ├── index.html      ← casca (~1 KB) que carrega app.css + app.js
│   ├── app.css         ← estilos
│   └── app.js          ← markup + lógica + dados
├── src/
│   ├── layout.html     ← head, CSS e header
│   ├── views.html      ← markup das 6 telas
│   ├── app.js          ← lógica (fases, perguntas, radar, biblioteca, histórico)
│   └── shell.html      ← casca do deploy
├── conceitos.json      ← biblioteca (fonte de verdade)
├── migracao.sql        ← schema completo + seed (rodar em outro projeto = mesmo banco)
└── build.py            ← gera index.html e dist/
```

Editar: mexa em `src/` ou `conceitos.json` e rode `python3 build.py`.

## O que o site faz

1. **Início** — proposta, 11 tradições culturais, as 8 fases, atalhos.
2. **Diagnóstico** — ikigai em 4 campos + 24 perguntas ponderadas (escala 0–4 de evidência: não existe → informal → parcial → documentado → medido). Progresso salvo no navegador.
3. **Radar & plano** — índice 0–100, radar SVG das 8 fases, faixa de maturidade, as 3 fases mais frágeis com 3 conceitos e o primeiro passo de cada uma. Histórico com delta.
4. **12 pontos** — checklist das 12 dimensões que um negócio precisa analisar (propósito, mercado, concorrência, clientes, oferta, receita, custos/caixa, operação, pessoas, negociação, riscos, inovação).
5. **Conceitos** — 40 conceitos filtráveis por cultura, com busca, aplicação prática, maturidade (experimental/beta/validado) e ligações "complementa".
6. **Evolução** — histórico local, changelog do método e formulário que grava propostas na tabela `contribuicoes` do Supabase.

## Modelo de dados (Supabase)

- `conceitos` — biblioteca versionada (`versao`, `maturidade`, `complementa text[]`), leitura pública.
- `conceito_versoes` — histórico de cada mudança de conceito (jsonb).
- `contribuicoes` — propostas da comunidade (insert público, leitura só de aprovadas → moderação).
- `analises` — snapshot opcional de diagnósticos (insert público).

Chave publishable usada no front: `sb_publishable_6Cl3...` (só leitura pública + insert em `contribuicoes`/`analises`).

## Como publicar na Vercel (1 comando)

O projeto `compasso` já existe na sua conta. Falta só o primeiro deploy:

```bash
cd estrategia-hub
npx vercel link --project compasso      # uma vez
npx vercel deploy dist --prod           # publica em compasso.vercel.app
```

Alternativa pelo painel: **vercel.com/new → Import → "Deploy without Git"**, arraste a pasta `dist/`.
Na Vercel, o `dist/index.html` busca `app.css` e `app.js` no bucket público do Supabase — funciona sem build e sem variável de ambiente.

Se preferir, também posso publicar em outro provedor estático (Netlify, Cloudflare Pages, GitHub Pages) — todos aceitam `dist/`.

## Próximos passos sugeridos

1. Moderação das contribuições (tela simples ou Google Sheets alimentado pela tabela `contribuicoes`).
2. Comparador "mesma fase por 3 culturas" (já anunciado no changelog como próximo).
3. Login opcional (Supabase Auth) para sincronizar histórico entre dispositivos em vez de `localStorage`.
4. Versionar conceitos com trigger que grava em `conceito_versoes` a cada update.

> Conteúdo educacional. Uso ético: estratagemas competitivas são dirigidas ao concorrente e ao mercado, nunca ao cliente — a transparência (amanah) tem precedência.
