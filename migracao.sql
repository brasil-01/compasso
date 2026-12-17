-- Compasso: biblioteca de conceitos versionada
create table if not exists public.conceitos (
  id            text primary key,
  nome          text not null,
  cultura       text not null,
  bandeira      text not null,
  fase          int  not null check (fase between 0 and 7),
  origem        text not null,
  resumo        text not null,
  aplicacao     text not null,
  complementa   text[] not null default '{}',
  maturidade    text not null default 'beta' check (maturidade in ('experimental','beta','validado')),
  versao        int  not null default 1,
  criado_em     timestamptz not null default now(),
  atualizado_em timestamptz not null default now()
);

create table if not exists public.conceito_versoes (
  id           bigserial primary key,
  conceito_id  text not null references public.conceitos(id) on delete cascade,
  versao       int  not null,
  historico    jsonb not null,
  criado_em    timestamptz not null default now()
);

create table if not exists public.contribuicoes (
  id         bigserial primary key,
  nome       text not null,
  cultura    text not null,
  fase       int  not null check (fase between 0 and 7),
  resumo     text not null,
  aplicacao  text not null,
  autor      text,
  status     text not null default 'pendente' check (status in ('pendente','aprovado','rejeitado')),
  criado_em  timestamptz not null default now()
);

create table if not exists public.analises (
  id           bigserial primary key,
  apelido      text,
  ikigai       jsonb not null,
  respostas    jsonb not null,
  scores_fase  jsonb not null,
  indice       int  not null,
  criado_em    timestamptz not null default now()
);

alter table public.conceitos enable row level security;
alter table public.conceito_versoes enable row level security;
alter table public.contribuicoes enable row level security;
alter table public.analises enable row level security;

drop policy if exists leitura_publica_conceitos on public.conceitos;
create policy leitura_publica_conceitos on public.conceitos for select using (true);

drop policy if exists envio_contribuicao on public.contribuicoes;
create policy envio_contribuicao on public.contribuicoes for insert with check (true);

drop policy if exists leitura_contribuicoes_aprovadas on public.contribuicoes;
create policy leitura_contribuicoes_aprovadas on public.contribuicoes for select using (status = 'aprovado');

drop policy if exists registro_analise on public.analises;
create policy registro_analise on public.analises for insert with check (true);

create or replace view public.conceitos_publicos as
  select id, nome, cultura, bandeira, fase, origem, resumo, aplicacao, complementa, maturidade, versao
  from public.conceitos order by fase, nome;

insert into public.conceitos (id,nome,cultura,bandeira,fase,origem,resumo,aplicacao,complementa,maturidade) values
('ikigai','Ikigai','japonesa','🇯🇵',0,'Japão · conceito tradicional','Interseção entre paixão, missão, profissão e vocação: o motivo de existir.','Responda as 4 perguntas do ikigai antes de qualquer análise estratégica; elas filtram todas as decisões seguintes.',ARRAY['amanah','ubuntu','golden-circle']::text[],'validado'),
('amanah','Amanah (Confiança Sagrada)','árabe','🇸🇦',0,'Tradição árabe-islâmica','Reputação e custódia: a promessa é sagrada e o confiável vence o barato.','Transparência total de preço e prazo; cada promessa cumprida vira ativo comercial.',ARRAY['guanxi','karam']::text[],'validado'),
('ubuntu','Ubuntu','africana','🇿🇦',0,'Filosofia Bantu (África do Sul)','Eu sou porque nós somos: a decisão considera a comunidade inteira.','Inclua equipe, fornecedores e comunidade no cálculo de toda decisão grande.',ARRAY['ikigai','lagom']::text[],'validado'),
('golden-circle','Círculo Dourado (Porquê)','americana','🇺🇸',0,'Simon Sinek, 2009','Comece pelo porquê (why), depois como, depois o quê.','Comunique porquê → como → o quê em vendas, marca e contratação.',ARRAY['ikigai','canvas']::text[],'validado'),
('pestel','PESTEL','ocidental','🌐',1,'Análise macro clássica','6 forças externas: político, econômico, social, tecnológico, ecológico e legal.','Revisão trimestral: 1 oportunidade e 1 ameaça priorizadas por categoria.',ARRAY['porter5','sun-tzu-terreno']::text[],'validado'),
('porter5','5 Forças de Porter','ocidental','🌐',1,'Michael Porter, 1979','Poder de clientes, fornecedores, concorrentes, substitutos e novos entrantes.','Mapeie as 5 forças do seu setor e identifique onde o preço é decidido.',ARRAY['pestel','bcg']::text[],'validado'),
('sun-tzu-terreno','Arte da Guerra: Terreno e Tempo','chinesa','🇨🇳',1,'Sun Tzu, ~séc. V a.C.','Vencer depende de terreno (mercado) e timing (tempo) antes de força bruta.','Só lance onde a vantagem é estrutural; escolha o terreno antes da batalha.',ARRAY['porter5','36-estratagemas']::text[],'validado'),
('arthashastra','Arthashastra: Alianças','indiana','🇮🇳',1,'Kautilya, ~séc. IV a.C.','Pragmatismo de estado: alianças, inteligência de mercado e balança de poder.','Classifique o ecossistema em aliados, neutros e adversários; cultive 1 aliança por mês.',ARRAY['guanxi','sun-tzu-terreno']::text[],'beta'),
('cenarios','Cenários (Shell)','ocidental','🌐',1,'Royal Dutch/Shell, anos 1970','Matriz de 2 incertezas críticas → 4 futuros plausíveis.','Defina 4 cenários para 3 anos e um gatilho de alerta para cada um.',ARRAY['pestel','plano-b-russo']::text[],'validado'),
('bcg','Matriz BCG','americana','🇺🇸',2,'Boston Consulting Group, 1970','Estrela, Vaca leiteira, Ponto de interrogação e Cachorro do portfólio.','Classifique o portfólio e decida investir, manter ou descontinuar cada linha.',ARRAY['ansoff','porter5']::text[],'validado'),
('ansoff','Matriz de Ansoff','ocidental','🌐',2,'Igor Ansoff, 1957','Crescimento: penetrar mercado, desenvolver produto ou diversificar.','Todo plano anual deve dizer em qual quadrante está e qual risco assumido.',ARRAY['bcg','blue-ocean']::text[],'validado'),
('36-estratagemas','36 Estratagemas','chinesa','🇨🇳',2,'Manual de estratégia chinesa','Situações de vantagem: esquivar-se, ganhar tempo, substituir, concentrar forças.','Evite guerra frontal: ataque a fraqueza do concorrente. Ética: nunca contra o cliente.',ARRAY['sun-tzu-terreno','xadrez']::text[],'beta'),
('xadrez','Xadrez: Profetização','russa','🇷🇺',2,'Escola clássica de xadrez (Nimzowitsch, Karpov, Kasparov)','Proteger antes de atacar; controlar o centro; pensar 5 lances à frente.','Antes de cada decisão, escreva: ''meu movimento obriga o concorrente a...?''',ARRAY['36-estratagemas','barganha']::text[],'beta'),
('posicionamento','Posicionamento (Ries & Trout)','americana','🇺🇸',2,'Al Ries & Jack Trout, 1981','Entrar na mente do cliente com uma ideia simples e diferente.','Uma frase de posicionamento que ninguém mais pode dizer com honestidade.',ARRAY['36-estratagemas','blue-ocean']::text[],'validado'),
('canvas','Business Model Canvas','ocidental','🌐',3,'Alexander Osterwalder, 2010','9 blocos: segmentos, proposta, canais, relacionamento, receita, recursos, atividades, parcerias e custos.','Desenhe em 1 hora; valide primeiro as hipóteses mais arriscadas.',ARRAY['vpc','jugaad']::text[],'validado'),
('vpc','Value Proposition Canvas','ocidental','🌐',3,'Osterwalder & Pigneur, 2014','Encaixe entre dores e ganhos do cliente e seus produtos/serviços.','Mapeie as 3 maiores dores e os 3 maiores ganhos de 1 persona real.',ARRAY['canvas','omotenashi']::text[],'validado'),
('jugaad','Jugaad (Inovação Frugal)','indiana','🇮🇳',3,'Tradição de inovação indiana','Resolver bem com o que se tem; inovação sob restrição.','Prototipe a ideia mais cara com menos de 1% do orçamento planejado.',ARRAY['canvas','lean-startup']::text[],'beta'),
('mudaraba','Mudaraba (Capital por Participação)','árabe','🇸🇦',3,'Finanças islâmicas clássicas','Parceria: um põe capital, outro trabalho; lucro e perda são compartilhados.','Estruture parcerias e incentivos onde todos comem do mesmo resultado.',ARRAY['waqf','mittelstand']::text[],'beta'),
('waqf','Waqf (Fundo Permanente)','árabe','🇸🇦',3,'Instituição de legado islâmica','Capital intocável que gera renda para sempre.','Crie um fundo de reserva/legado destinado a sobreviver a crises e gerações.',ARRAY['mudaraba','mittelstand']::text[],'beta'),
('mittelstand','Mittelstand (Campeão Oculto)','alemã','🇩🇪',3,'PMEs alemãs de nicho','Domínio técnico de um nicho, horizonte de gerações, formação interna.','Escolha 1 nicho para ser referência absoluta antes de diversificar.',ARRAY['waqf','arthashastra']::text[],'validado'),
('lean-tps','Lean / Toyota Production System','japonesa','🇯🇵',4,'Taiichi Ohno · Toyota','Eliminar 8 desperdícios; fluxo contínuo; puxar pela demanda.','Mapeie o fluxo do pedido à entrega e corte 1 desperdício por semana.',ARRAY['kaizen','poka-yoke']::text[],'validado'),
('kaizen','Kaizen','japonesa','🇯🇵',4,'Melhoria contínua japonesa','1% melhor por dia: progresso pequeno, medido, registrado e padronizado.','Toda semana: 1 melhoria, medida, registrada e compartilhada com o time.',ARRAY['lean-tps','pdca']::text[],'validado'),
('poka-yoke','Poka-yoke','japonesa','🇯🇵',4,'Shigeo Shingo · Toyota','Prevenir o erro em vez de inspecioná-lo depois.','Transforme os erros mais comuns do cliente em travas do processo/produto.',ARRAY['lean-tps','six-sigma']::text[],'validado'),
('plano-b-russo','Redundância e Plano B','russa','🇷🇺',4,'Cultura de resiliência sob escassez','Excedentes, duplo fornecedor e caixa de guerra como seguro de sobrevivência.','Liste os 3 pontos de falha únicos do negócio e garanta alternativa para cada um.',ARRAY['cenarios','mudaraba']::text[],'beta'),
('six-sigma','Six Sigma','americana','🇺🇸',4,'Motorola/GE, anos 1980','Reduzir a variância do processo a 3,4 defeitos por milhão.','Meça a variação do processo crítico antes de prometer qualidade.',ARRAY['lean-tps','poka-yoke']::text[],'validado'),
('omotenashi','Omotenashi','japonesa','🇯🇵',5,'Hospitalidade japonesa','Servir antecipando a necessidade, sem esperar recompensa.','Escreva 3 surpresas para o cliente que ele não pediu e implemente este mês.',ARRAY['karam','vpc']::text[],'validado'),
('karam','Karam (Generosidade do Souq)','árabe','🇸🇦',5,'Tradição árabe de hospitalidade','Dar antes de vender; o café e a conversa vêm antes do preço.','Entregue valor gratuito (conteúdo, conselho, amostra) antes da proposta.',ARRAY['omotenashi','guanxi']::text[],'beta'),
('guanxi','Guanxi (Redes de Confiança)','chinesa','🇨🇳',5,'Cultura chinesa de relacionamentos','Reciprocidade de longo prazo é o ativo mais valioso do negócio.','Mantenha contatos-chave aquecidos com valor genuíno; 1 relacionamento novo por semana.',ARRAY['karam','arthashastra']::text[],'validado'),
('barganha','Barganha Paciente','russa','🇷🇺',5,'Estilo clássico de negociação russo','Abertura firme, calma absoluta e respeito por quem tem alternativa forte.','Nunca aceite a primeira proposta; negocie com BATNA forte e sem pressa.',ARRAY['xadrez','guanxi']::text[],'beta'),
('cordialidade','Cordialidade Brasileira','brasileira','🇧🇷',5,'Jeitinho ético e calor humano','Proximidade e criatividade sob restrição, com transparência.','Use a adaptabilidade e a relação próxima como vantagem — nunca às custas da confiança.',ARRAY['karam','jugaad']::text[],'beta'),
('blue-ocean','Blue Ocean','ocidental','🌐',6,'Kim & Mauborgne, 2005','Criar mercado inexplorado em vez de disputar o oceano vermelho.','Liste 4 fatores que o setor dá por certo; elimine 2 e crie 2 novos.',ARRAY['ansoff','posicionamento']::text[],'validado'),
('wu-wei','Wu Wei (Timing)','chinesa','🇨🇳',6,'Taoísmo (Laozi)','Ação sem forçar: nadar com o fluxo do mercado em vez de contrariá-lo.','Se 3 testes falham, não duplique o orçamento — mude o momento ou o caminho.',ARRAY['lean-startup','sun-tzu-terreno']::text[],'beta'),
('lean-startup','Lean Startup (MVP)','americana','🇺🇸',6,'Eric Ries, 2011','Build-Measure-Learn; pivô com dados, sem ego.','Toda iniciativa nova nasce como MVP com métrica de decisão pré-definida.',ARRAY['jugaad','wu-wei']::text[],'validado'),
('ijtihad','Ijtihad (Inovar com Princípios)','árabe','🇸🇦',6,'Tradição de raciocínio jurídico islâmico','Esforço criativo dentro de princípios fixos.','Documente os 5 princípios inegociáveis da marca; inovação livre dentro deles.',ARRAY['amanah','kaizen']::text[],'beta'),
('chutzpah','Chutzpah / Startup Nation','israelita','🇮🇱',6,'Cultura de empreendedorismo israelense','Questionar hierarquia, falhar rápido e manter talento em estado de reserva.','Roda mensal de ''desafie o óbvio'': toda ideia precisa de um ''por que não?''.',ARRAY['lean-startup','shoshin']::text[],'beta'),
('disrupcao','Disrupção (Christensen)','americana','🇺🇸',6,'Clayton Christensen, 1997','Simplificar para o segmento descartado até assumir o topo do mercado.','Monitore qual cliente ''demasiado difícil'' um entrante pode começar a atender.',ARRAY['bcg','blue-ocean']::text[],'validado'),
('hoshin','Hoshin Kanri','japonesa','🇯🇵',7,'Toyota/Xerox, anos 1960','Desdobramento da estratégia até a métrica diária, com dono em cada nível.','Cada conclusão da análise vira meta com dono, prazo e indicador.',ARRAY['pdca','kaizen']::text[],'validado'),
('pdca','PDCA (Ciclo de Deming)','ocidental','🌐',7,'W. Edwards Deming','Planejar, Fazer, Checar, Agir — em ciclo interrompido apenas pela parada.','Rodada mensal: 1 hipótese, 1 teste, 1 aprendizado registrado.',ARRAY['kaizen','hoshin']::text[],'validado'),
('shoshin','Shoshin (Mente de Iniciante)','japonesa','🇯🇵',7,'Zen budismo','Esquecer o que já sabe para poder aprender de novo.','Anualmente, refaça o diagnóstico como se fosse a primeira vez.',ARRAY['chutzpah','ikigai']::text[],'beta'),
('lagom','Lagom (Equilíbrio)','nórdica','🇸🇪',7,'Cultura sueca','Nem excesso nem falta: o ritmo sustentável de crescer.','Cresça no ritmo que o caixa e a cultura conseguem sustentar.',ARRAY['ubuntu','mittelstand']::text[],'beta')
on conflict (id) do nothing;
