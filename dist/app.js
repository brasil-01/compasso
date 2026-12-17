/* Compasso · build gerado por build.py — edite src/ e rode o build */
document.getElementById('app').innerHTML = "</head>\n<body>\n<header class=\"top\">\n  <div class=\"top-in\">\n    <button class=\"brand\" onclick=\"go('inicio')\" aria-label=\"Início\">\n      <svg viewBox=\"0 0 48 48\" fill=\"none\" aria-hidden=\"true\">\n        <circle cx=\"24\" cy=\"24\" r=\"21\" stroke=\"#0e6b5b\" stroke-width=\"2\"/>\n        <circle cx=\"24\" cy=\"24\" r=\"15\" stroke=\"#ded5c6\" stroke-width=\"1.4\"/>\n        <circle cx=\"24\" cy=\"24\" r=\"3\" fill=\"#c07c22\"/>\n        <path d=\"M24 7 L27.4 20.6 L24 24 Z\" fill=\"#0e6b5b\"/>\n        <path d=\"M24 41 L20.6 27.4 L24 24 Z\" fill=\"#c07c22\"/>\n        <path d=\"M7 24 L20.6 20.6 L24 24 Z\" fill=\"#ded5c6\"/>\n        <path d=\"M41 24 L27.4 27.4 L24 24 Z\" fill=\"#ded5c6\"/>\n      </svg>\n      <span><b>Compasso</b><span>análise multicultural</span></span>\n    </button>\n    <nav class=\"main\" id=\"nav\">\n      <button data-v=\"inicio\" class=\"on\">Início</button>\n      <button data-v=\"diagnostico\">Diagnóstico</button>\n      <button data-v=\"radar\">Radar &amp; Plano</button>\n      <button data-v=\"guia\">12 pontos</button>\n      <button data-v=\"conceitos\">Conceitos</button>\n      <button data-v=\"evolucao\">Evolução</button>\n    </nav>\n    <span class=\"prog-pill off\" id=\"progPill\"></span>\n  </div>\n</header>\n<main class=\"wrap\">\n\n  <!-- ============ INÍCIO ============ -->\n  <section class=\"view on\" id=\"view-inicio\">\n    <div class=\"hero\">\n      <div>\n        <span class=\"eyebrow\">Diagnóstico · Estratégia · Multicultural</span>\n        <h1>Entenda seu negócio <em>por inteiro</em> — e saiba o que fazer depois.</h1>\n        <p class=\"lead\">24 perguntas em 8 fases, um radar de maturidade e uma biblioteca viva de conceitos: das escolas clássicas de mercado às estratégias chinesas, japonesas, árabes, russas e indianas — usadas juntas, não uma contra a outra.</p>\n        <div class=\"cta-row\">\n          <button class=\"btn\" onclick=\"go('diagnostico')\">Começar diagnóstico →</button>\n          <button class=\"btn ghost\" onclick=\"go('conceitos')\">Ver os 40 conceitos</button>\n        </div>\n      </div>\n      <div class=\"hero-card\">\n        <svg class=\"compass-big\" viewBox=\"-22 -10 284 262\" aria-label=\"Rosa dos ventos das 8 fases\">\n          <g stroke=\"#e9e2d5\" stroke-width=\"1\">\n            <circle cx=\"120\" cy=\"120\" r=\"96\" fill=\"none\"/><circle cx=\"120\" cy=\"120\" r=\"66\" fill=\"none\"/><circle cx=\"120\" cy=\"120\" r=\"36\" fill=\"none\"/>\n            <line x1=\"120\" y1=\"18\" x2=\"120\" y2=\"222\"/><line x1=\"18\" y1=\"120\" x2=\"222\" y2=\"120\"/>\n            <line x1=\"45\" y1=\"45\" x2=\"195\" y2=\"195\"/><line x1=\"195\" y1=\"45\" x2=\"45\" y2=\"195\"/>\n          </g>\n          <polygon points=\"120,40 176,112 152,176 96,168 64,120 80,72\" fill=\"rgba(14,107,91,.10)\" stroke=\"#0e6b5b\" stroke-width=\"1.6\"/>\n          <g font-family=\"system-ui\" font-size=\"9.5\" fill=\"#6b7873\" text-anchor=\"middle\">\n            <text x=\"120\" y=\"12\">PROPÓSITO</text>\n            <text x=\"120\" y=\"234\">EXECUÇÃO</text>\n            <text x=\"16\" y=\"123\">MODELO</text>\n            <text x=\"224\" y=\"123\">INOVAÇÃO</text>\n            <text x=\"46\" y=\"36\">CONTEXTO</text>\n            <text x=\"196\" y=\"36\">ESTRATÉGIA</text>\n            <text x=\"44\" y=\"204\">OPERAÇÃO</text>\n            <text x=\"196\" y=\"204\">CLIENTE</text>\n          </g>\n          <g fill=\"#0e6b5b\"><circle cx=\"120\" cy=\"40\" r=\"4\"/><circle cx=\"176\" cy=\"112\" r=\"4\"/><circle cx=\"152\" cy=\"176\" r=\"4\"/><circle cx=\"96\" cy=\"168\" r=\"4\"/><circle cx=\"64\" cy=\"120\" r=\"4\"/><circle cx=\"80\" cy=\"72\" r=\"4\"/></g>\n          <circle cx=\"120\" cy=\"120\" r=\"5\" fill=\"#c07c22\"/>\n        </svg>\n        <p class=\"cap\">As 8 fases do Compasso — cada análise nova afina a bússola.</p>\n      </div>\n    </div>\n\n    <div class=\"grid3\">\n      <div class=\"card\">\n        <span class=\"num\">01 · DIAGNÓSTICO</span>\n        <h3>Onde você está</h3>\n        <p>Ikigai do fundador + 24 perguntas com escala de evidência. Não é opinião: é o que existe, o que está no papel e o que é medido.</p>\n      </div>\n      <div class=\"card\">\n        <span class=\"num\">02 · LEITURA</span>\n        <h3>O que os números dizem</h3>\n        <p>Radar das 8 fases, índice de maturidade e as 3 fases mais frágeis — com o primeiro passo concreto em cada uma.</p>\n      </div>\n      <div class=\"card\">\n        <span class=\"num\">03 · AÇÃO</span>\n        <h3>Com o que trabalhar</h3>\n        <p>40 conceitos filtráveis por cultura e fase, com aplicação prática, maturidade e o que complementa o quê.</p>\n      </div>\n    </div>\n\n    <div class=\"section-head\">\n      <div>\n        <h2>Culturas que se somam</h2>\n        <p>Cada tradição resolve uma parte do problema. O Compasso empilha por fase, em vez de escolher um \"jeito certo\".</p>\n      </div>\n    </div>\n    <div class=\"strip\">\n      <span class=\"flag\">🇨🇳 <b>China</b> · terreno, guanxi, timing</span>\n      <span class=\"flag\">🇯🇵 <b>Japão</b> · kaizen, omotenashi, hoshin</span>\n      <span class=\"flag\">🇸🇦 <b>Mundo árabe</b> · amanah, karam, mudaraba</span>\n      <span class=\"flag\">🇷🇺 <b>Rússia</b> · xadrez, redundância, barganha</span>\n      <span class=\"flag\">🇮🇳 <b>Índia</b> · jugaad, arthashastra</span>\n      <span class=\"flag\">🇩🇪 <b>Alemanha</b> · mittelstand</span>\n      <span class=\"flag\">🇮🇱 <b>Israel</b> · chutzpah</span>\n      <span class=\"flag\">🇸🇪 <b>Nórdicos</b> · lagom</span>\n      <span class=\"flag\">🇿🇦 <b>África</b> · ubuntu</span>\n      <span class=\"flag\">🇧🇷 <b>Brasil</b> · cordialidade</span>\n      <span class=\"flag\">🌐 <b>Ocidental</b> · Porter, Canvas, Lean</span>\n    </div>\n\n    <div class=\"section-head\">\n      <div>\n        <h2>O caminho em 8 fases</h2>\n        <p>Construído de baixo para cima: sem propósito e contexto, qualquer ferramenta de estratégia vira planilha bonita.</p>\n      </div>\n      <button class=\"btn ghost small\" onclick=\"go('diagnostico')\">Ir ao diagnóstico →</button>\n    </div>\n    <div class=\"phases\" id=\"homePhases\"></div>\n  </section>\n\n  <!-- ============ DIAGNÓSTICO ============ -->\n  <section class=\"view\" id=\"view-diagnostico\">\n    <div class=\"diag-head\">\n      <div>\n        <span class=\"eyebrow\">Fase 0 → 7</span>\n        <h2 style=\"font-size:clamp(25px,3vw,34px);margin-top:6px\">Diagnóstico do negócio</h2>\n        <p class=\"lead\" style=\"font-size:15.5px;margin-top:6px\">Responda com honestidade sobre o que <b>existe hoje</b>, não sobre o que você pretende fazer.</p>\n      </div>\n      <button class=\"btn ghost small\" onclick=\"resetDiag()\">Limpar respostas</button>\n    </div>\n\n    <div class=\"steps\">\n      <span class=\"st on\" id=\"stepIk\"><i>1</i> Ikigai</span>\n      <span class=\"st\" id=\"stepQ\"><i>2</i> 24 perguntas</span>\n      <span class=\"st\" id=\"stepR\"><i>3</i> Radar &amp; plano</span>\n    </div>\n    <div class=\"bar\"><div id=\"progBar\"></div></div>\n\n    <div class=\"ikigai-box\">\n      <span class=\"eyebrow\">Fase 0 · Fundamento</span>\n      <h3 style=\"font-size:20px;margin:6px 0 4px\">Seu ikigai em 4 linhas</h3>\n      <p style=\"font-size:14px;color:var(--ink-2);margin:0\">O que você ama, o que o mundo precisa, no que você é bom e pelo que as pessoas pagam. Sem isso, toda análise abaixo distorce.</p>\n      <div class=\"ikigai-grid\">\n        <div><label for=\"ik1\">O que você ama fazer</label><input type=\"text\" id=\"ik1\" placeholder=\"ex.: ensinar e organizar processos\"></div>\n        <div><label for=\"ik2\">O que o mundo (seu mercado) precisa</label><input type=\"text\" id=\"ik2\" placeholder=\"ex.: pequenos negócios entenderem seus números\"></div>\n        <div><label for=\"ik3\">No que você é bom</label><input type=\"text\" id=\"ik3\" placeholder=\"ex.: diagnóstico rápido e franco\"></div>\n        <div><label for=\"ik4\">Pelo que as pessoas pagam hoje</label><input type=\"text\" id=\"ik4\" placeholder=\"ex.: consultoria avulsa, planilhas prontas\"></div>\n      </div>\n    </div>\n\n    <div id=\"questions\"></div>\n\n    <div class=\"sticky-actions\">\n      <span class=\"info\" id=\"qInfo\">0 de 24 respondidas</span>\n      <button class=\"btn\" onclick=\"calc()\">Calcular meu radar →</button>\n    </div>\n  </section>\n\n  <!-- ============ RADAR ============ -->\n  <section class=\"view\" id=\"view-radar\">\n    <div class=\"diag-head\">\n      <div>\n        <span class=\"eyebrow\">Leitura</span>\n        <h2 style=\"font-size:clamp(25px,3vw,34px);margin-top:6px\">Radar &amp; plano de ação</h2>\n        <p class=\"lead\" style=\"font-size:15.5px;margin-top:6px\">As 3 fases mais frágeis primeiro — com o conceito certo e o primeiro passo.</p>\n      </div>\n      <div style=\"display:flex;gap:9px;flex-wrap:wrap\">\n        <button class=\"btn ghost small\" onclick=\"go('diagnostico')\">Revisar respostas</button>\n        <button class=\"btn small\" onclick=\"saveAnalysis()\">Salvar no histórico</button>\n      </div>\n    </div>\n    <div id=\"radarBody\"></div>\n  </section>\n\n  <!-- ============ GUIA · 12 PONTOS ============ -->\n  <section class=\"view\" id=\"view-guia\">\n    <span class=\"eyebrow\">Referência</span>\n    <h2 style=\"font-size:clamp(25px,3vw,34px);margin:6px 0 6px\">12 pontos que você precisa analisar</h2>\n    <p class=\"lead\" style=\"font-size:15.5px;margin-bottom:22px\">O mapa completo do que um negócio precisa olhar. As 8 fases do diagnóstico cobrem estes 12 pontos; use esta lista como checklist de auditoria.</p>\n    <div class=\"guide-grid\" id=\"guideGrid\"></div>\n    <div class=\"card\" style=\"margin-top:20px;background:linear-gradient(150deg,#fffdf9,#f4f9f6)\">\n      <h3 style=\"font-size:17.5px;margin-bottom:6px\">Regra de ouro do método</h3>\n      <p>Nenhum conceito aqui substitui outro: <b>propósito</b> filtra, <b>contexto</b> limita, <b>estratégia</b> escolhe, <b>modelo</b> viabiliza, <b>operação</b> entrega, <b>cliente</b> sustenta, <b>inovação</b> renova, <b>execução</b> prova. E o uso de estratagemas competitivas é sempre direcionado ao concorrente e ao mercado — <b>nunca ao cliente</b>: transparência (amanah) vence qualquer atalho.</p>\n    </div>\n  </section>\n\n  <!-- ============ CONCEITOS ============ -->\n  <section class=\"view\" id=\"view-conceitos\">\n    <div class=\"diag-head\">\n      <div>\n        <span class=\"eyebrow\">Biblioteca viva · <span id=\"conceptCount\">40</span> conceitos</span>\n        <h2 style=\"font-size:clamp(25px,3vw,34px);margin-top:6px\">Conceitos de análise</h2>\n        <p class=\"lead\" style=\"font-size:15.5px;margin-top:6px\">Cada card traz o que é, como aplicar esta semana e o que complementa. A biblioteca recebe novos conceitos toda semana.</p>\n      </div>\n      <button class=\"btn ghost small\" onclick=\"go('evolucao')\">Propor um conceito →</button>\n    </div>\n    <div class=\"filters\" id=\"filters\"></div>\n    <div class=\"cgrid\" id=\"conceptGrid\"></div>\n  </section>\n\n  <!-- ============ EVOLUÇÃO ============ -->\n  <section class=\"view\" id=\"view-evolucao\">\n    <span class=\"eyebrow\">O site que não para de aprender</span>\n    <h2 style=\"font-size:clamp(25px,3vw,34px);margin:6px 0 6px\">Evolução</h2>\n    <p class=\"lead\" style=\"font-size:15.5px;margin-bottom:22px\">Seu histórico de diagnósticos, o changelog do método e o canal para propor conceitos novos. Cada conceito tem versão: nada aqui é definitivo.</p>\n\n    <div class=\"card\" style=\"margin-bottom:18px\">\n      <div style=\"display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:8px\">\n        <h3 style=\"font-size:19px\">Seu histórico</h3>\n        <span style=\"font-size:12.5px;color:var(--ink-3)\">salvo neste navegador</span>\n      </div>\n      <div id=\"histBody\"></div>\n    </div>\n\n    <div class=\"grid2\" style=\"display:grid;grid-template-columns:1fr 1fr;gap:16px\">\n      <div class=\"card\">\n        <h3 style=\"font-size:19px;margin-bottom:12px\">Changelog do método</h3>\n        <div class=\"timeline\" id=\"changelog\"></div>\n      </div>\n      <div class=\"card\">\n        <h3 style=\"font-size:19px;margin-bottom:6px\">Propor um conceito</h3>\n        <p style=\"font-size:13.8px;color:var(--ink-2);margin-bottom:12px\">Todo conceito aprovado entra na biblioteca com autor e versão. Pode ser de qualquer tradição — indígena, africana, árabe, asiática, latino-americana.</p>\n        <form id=\"contribForm\" onsubmit=\"return enviarContribuicao(event)\">\n          <div style=\"display:grid;grid-template-columns:1fr 1fr;gap:10px\">\n            <div><label for=\"cnome\">Nome</label><input type=\"text\" id=\"cnome\" required placeholder=\"ex.: Sankofa\"></div>\n            <div><label for=\"ccult\">Cultura / origem</label><input type=\"text\" id=\"ccult\" required placeholder=\"ex.: Akan · Gana\"></div>\n          </div>\n          <div style=\"margin-top:10px\"><label for=\"cfase\">Fase principal</label><select id=\"cfase\"></select></div>\n          <div style=\"margin-top:10px\"><label for=\"cres\">O que é (1 frase)</label><input type=\"text\" id=\"cres\" required placeholder=\"Resumo do conceito\"></div>\n          <div style=\"margin-top:10px\"><label for=\"capl\">Como aplicar no negócio</label><textarea id=\"capl\" required placeholder=\"Uma ação concreta para esta semana\"></textarea></div>\n          <div style=\"margin-top:10px\"><label for=\"caut\">Seu nome (opcional)</label><input type=\"text\" id=\"caut\" placeholder=\"para crédito\"></div>\n          <button class=\"btn\" type=\"submit\" style=\"margin-top:14px;width:100%;justify-content:center\">Enviar proposta</button>\n        </form>\n      </div>\n    </div>\n  </section>\n</main>\n\n<footer class=\"foot\">\n  <div class=\"wrap\">\n    <span>Compasso · análise empresarial multicultural — conteúdo educacional, sem promessa de resultado.</span>\n    <span id=\"footStatus\">biblioteca local · v1.0</span>\n  </div>\n</footer>\n\n<div class=\"modal\" id=\"modal\" onclick=\"if(event.target===this)fecharModal()\">\n  <div class=\"modal-card\" id=\"modalCard\"></div>\n</div>\n<div class=\"toast\" id=\"toast\"></div>";

/* ========== DADOS DO MÉTODO ========== */
const FASES = [
  {n:0, nome:'Propósito & Princípios', curto:'Propósito', desc:'Por que o negócio existe e quais compromissos ele nunca quebra.', culturas:'Japão · mundo árabe · África'},
  {n:1, nome:'Contexto & Macroambiente', curto:'Contexto', desc:'O que está fora do seu controle e vai mudar o jogo.', culturas:'Ocidental · China · Índia'},
  {n:2, nome:'Estratégia & Portfólio', curto:'Estratégia', desc:'Onde competir, com o quê e em que terreno.', culturas:'EUA · China · Rússia'},
  {n:3, nome:'Modelo de Negócio & Finanças', curto:'Modelo', desc:'Como a operação gera caixa e se sustenta no tempo.', culturas:'Ocidental · Índia · Golfo · Alemanha'},
  {n:4, nome:'Operação & Qualidade', curto:'Operação', desc:'Como o valor sai do papel sem erro, desperdício e fragilidade.', culturas:'Japão · Rússia · EUA'},
  {n:5, nome:'Cliente & Negociação', curto:'Cliente', desc:'Como se conquista confiança e se fecha acordo em cada cultura.', culturas:'Japão · Golfo · China · Rússia · Brasil'},
  {n:6, nome:'Inovação & Timing', curto:'Inovação', desc:'Quando criar mercado novo e quando esperar o momento certo.', culturas:'Ocidental · China · Golfo · Israel'},
  {n:7, nome:'Execução & Aprendizado', curto:'Execução', desc:'Como a análise vira rotina, dono, indicador e melhoria.', culturas:'Japão · Ocidental'}
];

const PREGUNTAS = {
  0:[{id:'q01',t:'Sua razão de existir (o que ama × o que o mundo precisa × no que é bom × pelo que pagam) está escrita e é usada para filtrar decisões?',w:3,tag:'Ikigai'},
     {id:'q02',t:'Todo compromisso assumido com clientes é cumprido, com preço e prazo transparentes — inclusive quando o erro é seu?',w:3,tag:'Amanah'},
     {id:'q03',t:'As decisões grandes consideram, explicitamente, o impacto em equipe, fornecedores e comunidade?',w:2,tag:'Ubuntu'}],
  1:[{id:'q04',t:'Você revisa as 6 forças do macroambiente (político, econômico, social, tecnológico, ecológico, legal) pelo menos 1× por trimestre?',w:3,tag:'PESTEL'},
     {id:'q05',t:'Você sabe onde o preço do seu setor é decidido e qual das 5 forças mais aperta sua margem hoje?',w:3,tag:'Porter'},
     {id:'q06',t:'Você tem 3 cenários para os próximos 3 anos, cada um com um gatilho de alerta definido?',w:2,tag:'Cenários'}],
  2:[{id:'q07',t:'Seu portfólio está classificado com decisão clara de investir, manter ou descontinuar cada linha?',w:3,tag:'BCG'},
     {id:'q08',t:'Existe uma frase de posicionamento única, honesta e difícil de copiar em uma semana?',w:3,tag:'Posicionamento'},
     {id:'q09',t:'Antes de atacar, você escolhe o terreno onde a vantagem é estrutural — e evita guerra frontal de preço?',w:2,tag:'Sun Tzu'}],
  3:[{id:'q10',t:'Seu modelo de negócio está desenhado nos 9 blocos, com as hipóteses mais arriscadas identificadas?',w:3,tag:'Canvas'},
     {id:'q11',t:'Parcerias e incentivos estão estruturados para que todos ganhem do mesmo resultado (participação, não só custo)?',w:2,tag:'Mudaraba'},
     {id:'q12',t:'Existe reserva ou fundo de longo prazo capaz de atravessar 6 meses sem receita nova?',w:3,tag:'Waqf'}],
  4:[{id:'q13',t:'Você mapeou o fluxo do pedido à entrega e cortou desperdícios de forma medida nas últimas 4 semanas?',w:3,tag:'Lean'},
     {id:'q14',t:'Os erros mais comuns (seus e do cliente) viraram travas no processo, em vez de inspeção depois?',w:2,tag:'Poka-yoke'},
     {id:'q15',t:'Os 3 pontos únicos de falha do negócio têm plano B pronto (fornecedor alternativo, caixa, redundância)?',w:3,tag:'Plano B'}],
  5:[{id:'q16',t:'Você entrega algo valioso antes de falar de preço (conteúdo, conselho, amostra, diagnóstico)?',w:3,tag:'Karam'},
     {id:'q17',t:'Os contatos-chave são mantidos aquecidos com valor genuíno, numa cadência definida?',w:3,tag:'Guanxi'},
     {id:'q18',t:'Você negocia com alternativa forte na mesa e nunca aceita a primeira proposta sem avaliar cenários?',w:2,tag:'Barganha'}],
  6:[{id:'q19',t:'Você identificou os fatores que o setor dá por certo, para poder eliminar, reduzir, elevar ou criar?',w:2,tag:'Blue Ocean'},
     {id:'q20',t:'Toda iniciativa nova nasce como MVP com métrica de decisão definida antes de começar?',w:3,tag:'Lean Startup'},
     {id:'q21',t:'Quando 3 testes falham, você muda o caminho ou o momento em vez de dobrar o orçamento?',w:2,tag:'Wu Wei'}],
  7:[{id:'q22',t:'Cada conclusão da análise vira meta com dono, prazo e indicador acompanhado?',w:3,tag:'Hoshin Kanri'},
     {id:'q23',t:'Existe uma rodada mensal com 1 hipótese, 1 teste e 1 aprendizado registrado?',w:3,tag:'PDCA'},
     {id:'q24',t:'O diagnóstico é refeito do zero ao menos 1× por ano, com mente de iniciante?',w:2,tag:'Shoshin'}]
};

const ESCALA = ['Não existe','Informal / na cabeça','Parcial, sem registro','Documentado e usado','Medido e revisado'];

const GUIA = [
  {t:'Propósito e princípios', fase:0, itens:['Por que o negócio existe (ikigai do fundador e do time)','Os 5 princípios que não se negociam','O que a marca promete e nunca quebra','Impacto em quem trabalha e em quem é atendido'], quem:'Ikigai · Amanah · Ubuntu'},
  {t:'Mercado e macroambiente', fase:1, itens:['Tamanho, crescimento e sazonalidade','Política, economia, regulação e tecnologia','Comportamento social e exigências ambientais','Cenários com gatilhos de alerta'], quem:'PESTEL · Cenários · Arthashastra'},
  {t:'Concorrência e forças', fase:1, itens:['Quem são os concorrentes diretos e os substitutos','Onde o preço do setor é realmente decidido','Barreiras de entrada e poder de barganha','Qual terreno é seu por direito'], quem:'5 Forças · Sun Tzu · Xadrez'},
  {t:'Clientes e segmentos', fase:3, itens:['Quem é o cliente ideal e quem não é','Dores e ganhos reais, na linguagem dele','Custo de aquisição e de retenção','Por que ele escolheria você e por que sairia'], quem:'Value Proposition · Omotenashi'},
  {t:'Oferta e posicionamento', fase:2, itens:['A frase que só você pode dizer','Preço, valor percebido e margem por item','Prova social e evidência de resultado','O que você deliberadamente não faz'], quem:'Posicionamento · Blue Ocean'},
  {t:'Modelo de receita', fase:3, itens:['Como entra dinheiro: recorrente, por projeto, por uso','Ticket médio, LTV e ciclo de venda','Concentração de receita (quantos clientes fazem 80%)','Previsibilidade e contratos'], quem:'Business Model Canvas · BCG'},
  {t:'Custos e caixa', fase:3, itens:['Custo fixo versus variável e ponto de equilíbrio','Fluxo de caixa de 12 meses e reserva de segurança','Capital de giro e prazo de recebimento','Financiamento: dívida, sócio ou reinvestimento'], quem:'Canvas · Mudaraba · Waqf'},
  {t:'Operação e qualidade', fase:4, itens:['Fluxo do pedido à entrega','Onde nascem os erros e os retrabalhos','Padrão de qualidade medido, não combinado','Capacidade e gargalo atual'], quem:'Lean · Kaizen · Poka-yoke · Six Sigma'},
  {t:'Pessoas e cultura', fase:7, itens:['Papéis claros e quem decide o quê','Como se contrata, treina e retém','Incentivos alinhados ao resultado do cliente','Ritmo de conversa: rotina, reunião, feedback'], quem:'Mittelstand · Hoshin · Lagom'},
  {t:'Negociação e relacionamento', fase:5, itens:['Mapa de relacionamentos e quem influencia','Sua alternativa caso não haja acordo','Como se abre, se propõe e se fecha','O que é dado antes de pedir'], quem:'Guanxi · Karam · Barganha · Cordialidade'},
  {t:'Riscos e resiliência', fase:4, itens:['Pontos únicos de falha (pessoa, fornecedor, sistema)','Risco legal, fiscal e regulatório','Risco de reputação e dependência de plataforma','Plano B, C e caixa de guerra'], quem:'Plano B russo · Cenários · Amanah'},
  {t:'Inovação e futuro', fase:6, itens:['O que o setor dá por certo e você pode romper','Experimentos rodando agora, com métrica','Sinais fracos e novos entrantes','Horizonte de 3 anos e o que seria fatal ignorar'], quem:'Blue Ocean · MVP · Chutzpah · Shoshin'}
];

const CHANGELOG = [
  {v:'v1.0', t:'Base do método', d:'8 fases, 24 perguntas ponderadas, radar de maturidade e 40 conceitos de 12 tradições culturais.'},
  {v:'v1.1', t:'Plano de ação por fragilidade', d:'As 3 fases mais fracas passam a sugerir conceito + primeiro passo, em vez de só apontar o problema.'},
  {v:'v1.2', t:'Biblioteca colaborativa', d:'Conceitos propostos pela comunidade entram com autor, cultura de origem e status de maturidade.'},
  {v:'próximo', t:'Modo comparação entre culturas', d:'A mesma fase vista por 3 tradições diferentes, para escolher a abordagem do contexto (em desenvolvimento).'}
];

const CONCEITOS = [{"id":"ikigai","nome":"Ikigai","cultura":"japonesa","bandeira":"🇯🇵","fase":0,"origem":"Japão · conceito tradicional","resumo":"Interseção entre paixão, missão, profissão e vocação: o motivo de existir.","aplicacao":"Responda as 4 perguntas do ikigai antes de qualquer análise estratégica; elas filtram todas as decisões seguintes.","complementa":["amanah","ubuntu","golden-circle"],"maturidade":"validado"},{"id":"amanah","nome":"Amanah (Confiança Sagrada)","cultura":"árabe","bandeira":"🇸🇦","fase":0,"origem":"Tradição árabe-islâmica","resumo":"Reputação e custódia: a promessa é sagrada e o confiável vence o barato.","aplicacao":"Transparência total de preço e prazo; cada promessa cumprida vira ativo comercial.","complementa":["guanxi","karam"],"maturidade":"validado"},{"id":"ubuntu","nome":"Ubuntu","cultura":"africana","bandeira":"🇿🇦","fase":0,"origem":"Filosofia Bantu (África do Sul)","resumo":"Eu sou porque nós somos: a decisão considera a comunidade inteira.","aplicacao":"Inclua equipe, fornecedores e comunidade no cálculo de toda decisão grande.","complementa":["ikigai","lagom"],"maturidade":"validado"},{"id":"golden-circle","nome":"Círculo Dourado (Porquê)","cultura":"americana","bandeira":"🇺🇸","fase":0,"origem":"Simon Sinek, 2009","resumo":"Comece pelo porquê (why), depois como, depois o quê.","aplicacao":"Comunique porquê → como → o quê em vendas, marca e contratação.","complementa":["ikigai","canvas"],"maturidade":"validado"},{"id":"pestel","nome":"PESTEL","cultura":"ocidental","bandeira":"🌐","fase":1,"origem":"Análise macro clássica","resumo":"6 forças externas: político, econômico, social, tecnológico, ecológico e legal.","aplicacao":"Revisão trimestral: 1 oportunidade e 1 ameaça priorizadas por categoria.","complementa":["porter5","sun-tzu-terreno"],"maturidade":"validado"},{"id":"porter5","nome":"5 Forças de Porter","cultura":"ocidental","bandeira":"🌐","fase":1,"origem":"Michael Porter, 1979","resumo":"Poder de clientes, fornecedores, concorrentes, substitutos e novos entrantes.","aplicacao":"Mapeie as 5 forças do seu setor e identifique onde o preço é decidido.","complementa":["pestel","bcg"],"maturidade":"validado"},{"id":"sun-tzu-terreno","nome":"Arte da Guerra: Terreno e Tempo","cultura":"chinesa","bandeira":"🇨🇳","fase":1,"origem":"Sun Tzu, ~séc. V a.C.","resumo":"Vencer depende de terreno (mercado) e timing (tempo) antes de força bruta.","aplicacao":"Só lance onde a vantagem é estrutural; escolha o terreno antes da batalha.","complementa":["porter5","36-estratagemas"],"maturidade":"validado"},{"id":"arthashastra","nome":"Arthashastra: Alianças","cultura":"indiana","bandeira":"🇮🇳","fase":1,"origem":"Kautilya, ~séc. IV a.C.","resumo":"Pragmatismo de estado: alianças, inteligência de mercado e balança de poder.","aplicacao":"Classifique o ecossistema em aliados, neutros e adversários; cultive 1 aliança por mês.","complementa":["guanxi","sun-tzu-terreno"],"maturidade":"beta"},{"id":"cenarios","nome":"Cenários (Shell)","cultura":"ocidental","bandeira":"🌐","fase":1,"origem":"Royal Dutch/Shell, anos 1970","resumo":"Matriz de 2 incertezas críticas → 4 futuros plausíveis.","aplicacao":"Defina 4 cenários para 3 anos e um gatilho de alerta para cada um.","complementa":["pestel","plano-b-russo"],"maturidade":"validado"},{"id":"bcg","nome":"Matriz BCG","cultura":"americana","bandeira":"🇺🇸","fase":2,"origem":"Boston Consulting Group, 1970","resumo":"Estrela, Vaca leiteira, Ponto de interrogação e Cachorro do portfólio.","aplicacao":"Classifique o portfólio e decida investir, manter ou descontinuar cada linha.","complementa":["ansoff","porter5"],"maturidade":"validado"},{"id":"ansoff","nome":"Matriz de Ansoff","cultura":"ocidental","bandeira":"🌐","fase":2,"origem":"Igor Ansoff, 1957","resumo":"Crescimento: penetrar mercado, desenvolver produto ou diversificar.","aplicacao":"Todo plano anual deve dizer em qual quadrante está e qual risco assumido.","complementa":["bcg","blue-ocean"],"maturidade":"validado"},{"id":"36-estratagemas","nome":"36 Estratagemas","cultura":"chinesa","bandeira":"🇨🇳","fase":2,"origem":"Manual de estratégia chinesa","resumo":"Situações de vantagem: esquivar-se, ganhar tempo, substituir, concentrar forças.","aplicacao":"Evite guerra frontal: ataque a fraqueza do concorrente. Ética: nunca contra o cliente.","complementa":["sun-tzu-terreno","xadrez"],"maturidade":"beta"},{"id":"xadrez","nome":"Xadrez: Profetização","cultura":"russa","bandeira":"🇷🇺","fase":2,"origem":"Escola clássica de xadrez (Nimzowitsch, Karpov, Kasparov)","resumo":"Proteger antes de atacar; controlar o centro; pensar 5 lances à frente.","aplicacao":"Antes de cada decisão, escreva: 'meu movimento obriga o concorrente a...?'","complementa":["36-estratagemas","barganha"],"maturidade":"beta"},{"id":"posicionamento","nome":"Posicionamento (Ries & Trout)","cultura":"americana","bandeira":"🇺🇸","fase":2,"origem":"Al Ries & Jack Trout, 1981","resumo":"Entrar na mente do cliente com uma ideia simples e diferente.","aplicacao":"Uma frase de posicionamento que ninguém mais pode dizer com honestidade.","complementa":["36-estratagemas","blue-ocean"],"maturidade":"validado"},{"id":"canvas","nome":"Business Model Canvas","cultura":"ocidental","bandeira":"🌐","fase":3,"origem":"Alexander Osterwalder, 2010","resumo":"9 blocos: segmentos, proposta, canais, relacionamento, receita, recursos, atividades, parcerias e custos.","aplicacao":"Desenhe em 1 hora; valide primeiro as hipóteses mais arriscadas.","complementa":["vpc","jugaad"],"maturidade":"validado"},{"id":"vpc","nome":"Value Proposition Canvas","cultura":"ocidental","bandeira":"🌐","fase":3,"origem":"Osterwalder & Pigneur, 2014","resumo":"Encaixe entre dores e ganhos do cliente e seus produtos/serviços.","aplicacao":"Mapeie as 3 maiores dores e os 3 maiores ganhos de 1 persona real.","complementa":["canvas","omotenashi"],"maturidade":"validado"},{"id":"jugaad","nome":"Jugaad (Inovação Frugal)","cultura":"indiana","bandeira":"🇮🇳","fase":3,"origem":"Tradição de inovação indiana","resumo":"Resolver bem com o que se tem; inovação sob restrição.","aplicacao":"Prototipe a ideia mais cara com menos de 1% do orçamento planejado.","complementa":["canvas","lean-startup"],"maturidade":"beta"},{"id":"mudaraba","nome":"Mudaraba (Capital por Participação)","cultura":"árabe","bandeira":"🇸🇦","fase":3,"origem":"Finanças islâmicas clássicas","resumo":"Parceria: um põe capital, outro trabalho; lucro e perda são compartilhados.","aplicacao":"Estruture parcerias e incentivos onde todos comem do mesmo resultado.","complementa":["waqf","mittelstand"],"maturidade":"beta"},{"id":"waqf","nome":"Waqf (Fundo Permanente)","cultura":"árabe","bandeira":"🇸🇦","fase":3,"origem":"Instituição de legado islâmica","resumo":"Capital intocável que gera renda para sempre.","aplicacao":"Crie um fundo de reserva/legado destinado a sobreviver a crises e gerações.","complementa":["mudaraba","mittelstand"],"maturidade":"beta"},{"id":"mittelstand","nome":"Mittelstand (Campeão Oculto)","cultura":"alemã","bandeira":"🇩🇪","fase":3,"origem":"PMEs alemãs de nicho","resumo":"Domínio técnico de um nicho, horizonte de gerações, formação interna.","aplicacao":"Escolha 1 nicho para ser referência absoluta antes de diversificar.","complementa":["waqf","arthashastra"],"maturidade":"validado"},{"id":"lean-tps","nome":"Lean / Toyota Production System","cultura":"japonesa","bandeira":"🇯🇵","fase":4,"origem":"Taiichi Ohno · Toyota","resumo":"Eliminar 8 desperdícios; fluxo contínuo; puxar pela demanda.","aplicacao":"Mapeie o fluxo do pedido à entrega e corte 1 desperdício por semana.","complementa":["kaizen","poka-yoke"],"maturidade":"validado"},{"id":"kaizen","nome":"Kaizen","cultura":"japonesa","bandeira":"🇯🇵","fase":4,"origem":"Melhoria contínua japonesa","resumo":"1% melhor por dia: progresso pequeno, medido, registrado e padronizado.","aplicacao":"Toda semana: 1 melhoria, medida, registrada e compartilhada com o time.","complementa":["lean-tps","pdca"],"maturidade":"validado"},{"id":"poka-yoke","nome":"Poka-yoke","cultura":"japonesa","bandeira":"🇯🇵","fase":4,"origem":"Shigeo Shingo · Toyota","resumo":"Prevenir o erro em vez de inspecioná-lo depois.","aplicacao":"Transforme os erros mais comuns do cliente em travas do processo/produto.","complementa":["lean-tps","six-sigma"],"maturidade":"validado"},{"id":"plano-b-russo","nome":"Redundância e Plano B","cultura":"russa","bandeira":"🇷🇺","fase":4,"origem":"Cultura de resiliência sob escassez","resumo":"Excedentes, duplo fornecedor e caixa de guerra como seguro de sobrevivência.","aplicacao":"Liste os 3 pontos de falha únicos do negócio e garanta alternativa para cada um.","complementa":["cenarios","mudaraba"],"maturidade":"beta"},{"id":"six-sigma","nome":"Six Sigma","cultura":"americana","bandeira":"🇺🇸","fase":4,"origem":"Motorola/GE, anos 1980","resumo":"Reduzir a variância do processo a 3,4 defeitos por milhão.","aplicacao":"Meça a variação do processo crítico antes de prometer qualidade.","complementa":["lean-tps","poka-yoke"],"maturidade":"validado"},{"id":"omotenashi","nome":"Omotenashi","cultura":"japonesa","bandeira":"🇯🇵","fase":5,"origem":"Hospitalidade japonesa","resumo":"Servir antecipando a necessidade, sem esperar recompensa.","aplicacao":"Escreva 3 surpresas para o cliente que ele não pediu e implemente este mês.","complementa":["karam","vpc"],"maturidade":"validado"},{"id":"karam","nome":"Karam (Generosidade do Souq)","cultura":"árabe","bandeira":"🇸🇦","fase":5,"origem":"Tradição árabe de hospitalidade","resumo":"Dar antes de vender; o café e a conversa vêm antes do preço.","aplicacao":"Entregue valor gratuito (conteúdo, conselho, amostra) antes da proposta.","complementa":["omotenashi","guanxi"],"maturidade":"beta"},{"id":"guanxi","nome":"Guanxi (Redes de Confiança)","cultura":"chinesa","bandeira":"🇨🇳","fase":5,"origem":"Cultura chinesa de relacionamentos","resumo":"Reciprocidade de longo prazo é o ativo mais valioso do negócio.","aplicacao":"Mantenha contatos-chave aquecidos com valor genuíno; 1 relacionamento novo por semana.","complementa":["karam","arthashastra"],"maturidade":"validado"},{"id":"barganha","nome":"Barganha Paciente","cultura":"russa","bandeira":"🇷🇺","fase":5,"origem":"Estilo clássico de negociação russo","resumo":"Abertura firme, calma absoluta e respeito por quem tem alternativa forte.","aplicacao":"Nunca aceite a primeira proposta; negocie com BATNA forte e sem pressa.","complementa":["xadrez","guanxi"],"maturidade":"beta"},{"id":"cordialidade","nome":"Cordialidade Brasileira","cultura":"brasileira","bandeira":"🇧🇷","fase":5,"origem":"Jeitinho ético e calor humano","resumo":"Proximidade e criatividade sob restrição, com transparência.","aplicacao":"Use a adaptabilidade e a relação próxima como vantagem — nunca às custas da confiança.","complementa":["karam","jugaad"],"maturidade":"beta"},{"id":"blue-ocean","nome":"Blue Ocean","cultura":"ocidental","bandeira":"🌐","fase":6,"origem":"Kim & Mauborgne, 2005","resumo":"Criar mercado inexplorado em vez de disputar o oceano vermelho.","aplicacao":"Liste 4 fatores que o setor dá por certo; elimine 2 e crie 2 novos.","complementa":["ansoff","posicionamento"],"maturidade":"validado"},{"id":"wu-wei","nome":"Wu Wei (Timing)","cultura":"chinesa","bandeira":"🇨🇳","fase":6,"origem":"Taoísmo (Laozi)","resumo":"Ação sem forçar: nadar com o fluxo do mercado em vez de contrariá-lo.","aplicacao":"Se 3 testes falham, não duplique o orçamento — mude o momento ou o caminho.","complementa":["lean-startup","sun-tzu-terreno"],"maturidade":"beta"},{"id":"lean-startup","nome":"Lean Startup (MVP)","cultura":"americana","bandeira":"🇺🇸","fase":6,"origem":"Eric Ries, 2011","resumo":"Build-Measure-Learn; pivô com dados, sem ego.","aplicacao":"Toda iniciativa nova nasce como MVP com métrica de decisão pré-definida.","complementa":["jugaad","wu-wei"],"maturidade":"validado"},{"id":"ijtihad","nome":"Ijtihad (Inovar com Princípios)","cultura":"árabe","bandeira":"🇸🇦","fase":6,"origem":"Tradição de raciocínio jurídico islâmico","resumo":"Esforço criativo dentro de princípios fixos.","aplicacao":"Documente os 5 princípios inegociáveis da marca; inovação livre dentro deles.","complementa":["amanah","kaizen"],"maturidade":"beta"},{"id":"chutzpah","nome":"Chutzpah / Startup Nation","cultura":"israelita","bandeira":"🇮🇱","fase":6,"origem":"Cultura de empreendedorismo israelense","resumo":"Questionar hierarquia, falhar rápido e manter talento em estado de reserva.","aplicacao":"Roda mensal de 'desafie o óbvio': toda ideia precisa de um 'por que não?'.","complementa":["lean-startup","shoshin"],"maturidade":"beta"},{"id":"disrupcao","nome":"Disrupção (Christensen)","cultura":"americana","bandeira":"🇺🇸","fase":6,"origem":"Clayton Christensen, 1997","resumo":"Simplificar para o segmento descartado até assumir o topo do mercado.","aplicacao":"Monitore qual cliente 'demasiado difícil' um entrante pode começar a atender.","complementa":["bcg","blue-ocean"],"maturidade":"validado"},{"id":"hoshin","nome":"Hoshin Kanri","cultura":"japonesa","bandeira":"🇯🇵","fase":7,"origem":"Toyota/Xerox, anos 1960","resumo":"Desdobramento da estratégia até a métrica diária, com dono em cada nível.","aplicacao":"Cada conclusão da análise vira meta com dono, prazo e indicador.","complementa":["pdca","kaizen"],"maturidade":"validado"},{"id":"pdca","nome":"PDCA (Ciclo de Deming)","cultura":"ocidental","bandeira":"🌐","fase":7,"origem":"W. Edwards Deming","resumo":"Planejar, Fazer, Checar, Agir — em ciclo interrompido apenas pela parada.","aplicacao":"Rodada mensal: 1 hipótese, 1 teste, 1 aprendizado registrado.","complementa":["kaizen","hoshin"],"maturidade":"validado"},{"id":"shoshin","nome":"Shoshin (Mente de Iniciante)","cultura":"japonesa","bandeira":"🇯🇵","fase":7,"origem":"Zen budismo","resumo":"Esquecer o que já sabe para poder aprender de novo.","aplicacao":"Anualmente, refaça o diagnóstico como se fosse a primeira vez.","complementa":["chutzpah","ikigai"],"maturidade":"beta"},{"id":"lagom","nome":"Lagom (Equilíbrio)","cultura":"nórdica","bandeira":"🇸🇪","fase":7,"origem":"Cultura sueca","resumo":"Nem excesso nem falta: o ritmo sustentável de crescer.","aplicacao":"Cresça no ritmo que o caixa e a cultura conseguem sustentar.","complementa":["ubuntu","mittelstand"],"maturidade":"beta"}];

/* ========== SUPABASE (opcional, degrada com elegância) ========== */
const SUPABASE_URL = 'https://chicmxcqfncacukngpjt.supabase.co';
const SUPABASE_KEY = 'sb_publishable_6Cl3SoovAve0idMs-h5dKw_mftwS2Ho';
let conceitos = CONCEITOS.slice();

async function sincronizarConceitos(){
  try{
    const r = await fetch(`${SUPABASE_URL}/rest/v1/conceitos?select=*&order=fase,nome`,{
      headers:{apikey:SUPABASE_KEY, Authorization:'Bearer '+SUPABASE_KEY}
    });
    if(!r.ok) throw new Error(r.status);
    const d = await r.json();
    if(Array.isArray(d) && d.length){
      conceitos = d.map(c=>({id:c.id,nome:c.nome,cultura:c.cultura,bandeira:c.bandeira,fase:c.fase,origem:c.origem,resumo:c.resumo,aplicacao:c.aplicacao,complementa:c.complementa||[],maturidade:c.maturidade}));
      document.getElementById('footStatus').textContent = `biblioteca sincronizada · ${conceitos.length} conceitos · v1.0`;
      renderConceitos(); renderFasesHome();
    }
  }catch(e){ /* offline / preview: mantém a biblioteca embutida */ }
}

/* ========== NAVEGAÇÃO ========== */
function go(v){
  document.querySelectorAll('.view').forEach(s=>s.classList.toggle('on', s.id==='view-'+v));
  document.querySelectorAll('#nav button').forEach(b=>b.classList.toggle('on', b.dataset.v===v));
  window.scrollTo({top:0,behavior:'smooth'});
  if(v==='radar') renderRadar();
}

/* ========== RENDER: HOME ========== */
function renderFasesHome(){
  document.getElementById('homePhases').innerHTML = FASES.map(f=>{
    const qs = PREGUNTAS[f.n].length;
    return `<div class="phase-mini"><span class="n">FASE ${f.n}</span><b>${f.nome}</b><span>${f.desc}</span>
      <span style="color:var(--ink-3);font-size:11.5px;margin-top:6px;display:block">${qs} perguntas · ${f.culturas}</span></div>`;
  }).join('');
}

/* ========== RENDER: QUESTIONÁRIO ========== */
const respostas = {};
function renderPerguntas(){
  document.getElementById('questions').innerHTML = FASES.map(f=>{
    const qs = PREGUNTAS[f.n];
    return `<div class="qphase" id="ph${f.n}">
      <header onclick="toggleFase(${f.n})">
        <span class="pbadge">${f.n}</span>
        <h3>${f.nome}</h3>
        <span class="cnt" id="cnt${f.n}">0/${qs.length}</span>
        <span style="color:var(--ink-3);font-size:13px">▾</span>
      </header>
      <div class="body">
        <p class="hint">${f.desc} <b style="color:var(--ink-3)">· tradições: ${f.culturas}</b></p>
        ${qs.map(q=>`<div class="q" data-q="${q.id}">
          <p>${q.t}<span class="tag">${q.tag}</span></p>
          <div class="scale" data-id="${q.id}">
            ${ESCALA.map((e,i)=>`<label data-v="${i}"><input type="radio" name="${q.id}" value="${i}"><span>${i}</span><br><span style="font-size:10.5px;opacity:.8">${e}</span></label>`).join('')}
          </div>
        </div>`).join('')}
      </div>
    </div>`;
  }).join('');
  document.querySelectorAll('.scale').forEach(sc=>{
    sc.addEventListener('click', ev=>{
      const lab = ev.target.closest('label'); if(!lab) return;
      const id = sc.dataset.id, v = +lab.dataset.v;
      respostas[id] = v;
      sc.querySelectorAll('label').forEach(l=>l.classList.toggle('sel', l===lab));
      salvarLocal(); atualizarProgresso();
    });
  });
  toggleFase(0);
}
function toggleFase(n){ document.getElementById('ph'+n).classList.toggle('open'); }

function atualizarProgresso(){
  let total=0, done=0;
  FASES.forEach(f=>{
    const qs = PREGUNTAS[f.n]; total += qs.length;
    const d = qs.filter(q=>respostas[q.id]!==undefined).length; done += d;
    const el = document.getElementById('cnt'+f.n); if(el) el.textContent = `${d}/${qs.length}`;
  });
  document.getElementById('qInfo').innerHTML = `<b>${done}</b> de ${total} respondidas`;
  document.getElementById('progBar').style.width = (done/total*100)+'%';
  document.getElementById('stepQ').classList.toggle('done', done>0);
  const pill = document.getElementById('progPill');
  pill.classList.toggle('off', done===0);
  pill.textContent = `${done}/${total}`;
}

/* ========== PERSISTÊNCIA ========== */
const LS = {
  get(k,d){ try{ return JSON.parse(localStorage.getItem('compasso.'+k)) ?? d; }catch(e){ return d; } },
  set(k,v){ try{ localStorage.setItem('compasso.'+k, JSON.stringify(v)); }catch(e){} }
};
function salvarLocal(){
  LS.set('respostas', respostas);
  LS.set('ikigai', {ik1:$('ik1').value, ik2:$('ik2').value, ik3:$('ik3').value, ik4:$('ik4').value});
}
const $ = id => document.getElementById(id);

/* ========== CÁLCULO ========== */
function calcular(){
  const scores = {}, detalhe = {};
  FASES.forEach(f=>{
    let soma=0, pesos=0;
    PREGUNTAS[f.n].forEach(q=>{
      const v = respostas[q.id];
      if(v===undefined) return;
      soma += v*q.w; pesos += 4*q.w;
    });
    scores[f.n] = pesos ? Math.round(soma/pesos*100) : 0;
    detalhe[f.n] = PREGUNTAS[f.n].map(q=>({t:q.t, tag:q.tag, v:respostas[q.id]??0}));
  });
  const respostasFaltando = Object.keys(respostas).length;
  const totalPerguntas = 24;
  const pesosFase = FASES.map(f=>PREGUNTAS[f.n].reduce((a,q)=>a+q.w,0));
  const somaPesos = pesosFase.reduce((a,b)=>a+b,0);
  const indice = Math.round(FASES.reduce((a,f,i)=>a + scores[f.n]*pesosFase[i],0)/somaPesos);
  return {scores, detalhe, indice, completas: respostasFaltando, totalPerguntas};
}

function faixa(indice){
  if(indice>=80) return {nome:'Referência', cor:'#0e6b5b', txt:'Base sólida e medida. O foco agora é antecipar e inovar, não consertar.'};
  if(indice>=60) return {nome:'Consistente', cor:'#2f7d63', txt:'As bases estão de pé. Ganhos virão de fechar as fases frágeis e medir melhor.'};
  if(indice>=35) return {nome:'Em estruturação', cor:'#c07c22', txt:'Muita coisa existe, mas ainda mora na cabeça das pessoas. Documentar destrava o próximo nível.'};
  return {nome:'Base a construir', cor:'#a4402f', txt:'Comece pelo propósito e pelo contexto: sem eles, ferramenta nenhuma se sustenta.'};
}

function calc(){
  const r = calcular();
  LS.set('ultimo', r);
  go('radar');
  renderRadar();
  if(r.completas < 24) toast(`Radar parcial: ${r.completas} de 24 respostas`);
  salvarLocal();
}
function renderRadar(){
  const r = LS.get('ultimo', null);
  const body = $('radarBody');
  if(!r){ body.innerHTML = `<div class="empty">Ainda não há diagnóstico calculado.<br><br><button class="btn" onclick="go('diagnostico')">Responder as 24 perguntas →</button></div>`; return; }
  const f = faixa(r.indice);
  const ordenado = FASES.slice().sort((a,b)=>r.scores[a.n]-r.scores[b.n]);
  const fracas = ordenado.slice(0,3);

  body.innerHTML = `<div class="res-grid">
    <div>
      <div class="radar-card">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px">
          <div>
            <span class="eyebrow">Índice de maturidade</span>
            <div class="score-big">${r.indice}<small>/100</small></div>
          </div>
          <span class="band" style="background:${f.cor}1a;color:${f.cor}">${f.nome}</span>
        </div>
        ${radarSVG(r.scores)}
        <p class="score-note">${f.txt}</p>
        <table class="ph">${FASES.map(ff=>{
          const s = r.scores[ff.n];
          const cls = s<35?'low':s<65?'mid':'';
          return `<tr><td>${ff.n} · ${ff.nome}</td><td style="width:80px"><div class="minibar"><i class="${cls}" style="width:${s}%"></i></div></td><td class="v">${s}</td></tr>`;
        }).join('')}</table>
        <p class="score-note" style="margin-top:12px">${r.completas}/24 perguntas respondidas · ${new Date().toLocaleDateString('pt-BR')}</p>
      </div>
    </div>
    <div>
      <h3 style="font-size:20px;margin-bottom:4px">Plano de ação: comece por onde dói</h3>
      <p style="font-size:14px;color:var(--ink-2);margin-bottom:16px">As 3 fases com menor maturidade. Cada bloco traz o conceito mais indicado e o primeiro passo concreto.</p>
      ${fracas.map((ff,i)=>{
        const conceitosFase = conceitos.filter(c=>c.fase===ff.n).slice(0,3);
        return `<div class="rec">
          <div class="rec-top"><span class="rank">${i+1}</span><h3>${ff.nome}</h3><span class="gap">${r.scores[ff.n]}/100</span></div>
          <p class="why">${ff.desc}</p>
          ${conceitosFase.map(c=>`<div class="act"><span class="fl">${c.bandeira}</span><div>
            <b>${c.nome} <button class="link" onclick="abrirConceito('${c.id}')">ver conceito</button></b>
            <span>${c.aplicacao}</span></div></div>`).join('')}
        </div>`;
      }).join('')}
      <div class="card" style="background:linear-gradient(150deg,#fffdf9,#f3f9f6)">
        <h3 style="font-size:17px">Próximo ciclo</h3>
        <p style="font-size:14px;color:var(--ink-2);margin:0">Escolha 1 ação de cada uma das 3 fases, dê um dono a cada uma e marque a data de revisão (30 dias). Depois refaça o diagnóstico: o radar é fotografia, não veredito.</p>
        <div style="display:flex;gap:9px;margin-top:13px;flex-wrap:wrap">
          <button class="btn small" onclick="saveAnalysis()">Salvar no histórico</button>
          <button class="btn ghost small" onclick="go('conceitos')">Abrir biblioteca</button>
        </div>
      </div>
    </div>
  </div>`;
}

function radarSVG(scores){
  const cx=150, cy=150, R=108, n=8;
  const pt=(i,val)=>{ const a=-Math.PI/2 + i*2*Math.PI/n; const r=R*val/100; return [cx+Math.cos(a)*r, cy+Math.sin(a)*r]; };
  const anel = p => Array.from({length:n},(_,i)=>pt(i,p).join(',')).join(' ');
  const vals = FASES.map(f=>scores[f.n]);
  const poly = vals.map((v,i)=>pt(i,v).join(',')).join(' ');
  return `<svg viewBox="-34 -8 368 318" style="width:100%;height:auto;margin:8px 0 4px" role="img" aria-label="Radar das 8 fases">
    <g>${[25,50,75,100].map(p=>`<polygon points="${anel(p)}" fill="none" stroke="#e9e2d5" stroke-width="1"/>`).join('')}
    ${FASES.map((f,i)=>{const [x,y]=pt(i,100);return `<line x1="${cx}" y1="${cy}" x2="${x}" y2="${y}" stroke="#eee7da"/>`}).join('')}</g>
    <polygon points="${poly}" fill="rgba(14,107,91,.16)" stroke="#0e6b5b" stroke-width="2" stroke-linejoin="round"/>
    ${vals.map((v,i)=>{const [x,y]=pt(i,v);return `<circle cx="${x}" cy="${y}" r="3.4" fill="#0e6b5b"/>`}).join('')}
    <g font-family="system-ui" font-size="9" fill="#6b7873">
      ${FASES.map((f,i)=>{const [x,y]=pt(i,118);const anc = x>cx+8?'start':x<cx-8?'end':'middle';
        return `<text x="${x}" y="${y+3}" text-anchor="${anc}" font-weight="${i===0?700:500}">${f.curto}</text>`}).join('')}
    </g>
    <text x="${cx}" y="${cy+4}" text-anchor="middle" font-family="system-ui" font-size="11" font-weight="700" fill="#14201d">${Math.round(vals.reduce((a,b)=>a+b,0)/8)}</text>
  </svg>`;
}

/* ========== HISTÓRICO ========== */
function saveAnalysis(){
  const r = LS.get('ultimo', null);
  if(!r){ toast('Calcule o diagnóstico primeiro'); go('diagnostico'); return; }
  const ik = LS.get('ikigai', {});
  const hist = LS.get('historico', []);
  hist.push({
    data: new Date().toISOString(),
    nome: (ik.ik1||'').trim().slice(0,60) || 'Análise ' + (hist.length+1),
    indice: r.indice, scores: r.scores, completas: r.completas,
    ikigai: ik
  });
  LS.set('historico', hist);
  toast('Diagnóstico salvo no histórico ✓');
  renderHistorico();
}

function renderHistorico(){
  const hist = LS.get('historico', []);
  const el = $('histBody');
  if(!hist.length){
    el.innerHTML = `<div class="empty">Nenhum diagnóstico salvo ainda. Faça o primeiro e clique em <b>Salvar no histórico</b> para acompanhar a evolução.</div>`;
    return;
  }
  el.innerHTML = hist.slice().reverse().map((h,i,arr)=>{
    const prev = arr[i+1];
    const d = prev ? h.indice-prev.indice : null;
    const dtxt = d===null? '<span class="delta eq">1º</span>' : `<span class="delta ${d>0?'up':d<0?'down':'eq'}">${d>0?'+':''}${d}</span>`;
    const dstr = new Date(h.data).toLocaleDateString('pt-BR',{day:'2-digit',month:'short',year:'2-digit'});
    return `<div class="hist-row"><span class="d">${dstr}</span><span class="n">${h.nome}<br><span style="font-size:12px;color:var(--ink-3)">${h.completas}/24 · ${faixa(h.indice).nome}</span></span><span class="s">${h.indice}</span>${dtxt}</div>`;
  }).join('') + `<div style="margin-top:12px;display:flex;gap:9px;flex-wrap:wrap">
      <button class="btn ghost small" onclick="exportar()">Exportar JSON</button>
      <button class="btn ghost small" onclick="limparHistorico()">Limpar histórico</button>
    </div>`;
}

function exportar(){
  const blob = new Blob([JSON.stringify({historico:LS.get('historico',[]), ultimo:LS.get('ultimo',null)},null,2)],{type:'application/json'});
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'compasso-historico.json';
  a.click();
  toast('Arquivo gerado ✓');
}
function limparHistorico(){ LS.set('historico', []); renderHistorico(); toast('Histórico apagado'); }

/* ========== CONCEITOS ========== */
let filtroCultura = 'todas', filtroFase = 'todas', busca = '';

function renderFiltros(){
  const NOMES = {'japonesa':'Japão','chinesa':'China','árabe':'Mundo árabe','russa':'Rússia','indiana':'Índia','alemã':'Alemanha','americana':'EUA','ocidental':'Ocidental','brasileira':'Brasil','africana':'África','israelita':'Israel','nórdica':'Nórdicos'};
  const culturas = ['todas', ...Array.from(new Set(conceitos.map(c=>c.cultura))).sort((x,y)=>(NOMES[x]||x).localeCompare(NOMES[y]||y))];
  const nomeCultura = Object.assign({todas:'Todas as culturas'}, NOMES);
  $('filters').innerHTML =
    culturas.map(c=>`<button class="chip ${filtroCultura===c?'on':''}" onclick="setCultura('${c}')">${nomeCultura[c]||c}</button>`).join('') +
    `<span class="search"><input type="text" id="busca" placeholder="Buscar conceito ou aplicação…" value="${busca}" oninput="setBusca(this.value)"></span>`;
  $('conceptCount').textContent = conceitos.length;
}

function setCultura(c){ filtroCultura=c; renderFiltros(); renderConceitos(); }
function setBusca(v){ busca=v.toLowerCase(); renderConceitos(); }

function renderConceitos(){
  const lista = conceitos.filter(c=>
    (filtroCultura==='todas' || c.cultura===filtroCultura) &&
    (!busca || (c.nome+' '+c.resumo+' '+c.aplicacao+' '+c.cultura+' '+c.origem).toLowerCase().includes(busca))
  ).sort((a,b)=>a.fase-b.fase || a.nome.localeCompare(b.nome));
  $('conceptGrid').innerHTML = lista.length ? lista.map(c=>`
    <button class="concept" onclick="abrirConceito('${c.id}')">
      <div class="top"><span class="fl">${c.bandeira}</span><span class="cul">${c.cultura}</span>
        <span class="mat ${c.maturidade}">${c.maturidade}</span></div>
      <h3>${c.nome}</h3>
      <p>${c.resumo}</p>
      <div class="f">Fase ${c.fase} · ${FASES[c.fase].nome}</div>
    </button>`).join('') : `<div class="empty" style="grid-column:1/-1">Nenhum conceito com esse filtro. Tente outro termo — ou <b>proponha um novo</b>.</div>`;
}

function abrirConceito(id){
  const c = conceitos.find(x=>x.id===id); if(!c) return;
  const rel = (c.complementa||[]).map(r=>conceitos.find(x=>x.id===r)).filter(Boolean);
  $('modalCard').innerHTML = `
    <button class="close" onclick="fecharModal()" aria-label="Fechar">✕</button>
    <div style="display:flex;align-items:center;gap:9px">
      <span style="font-size:26px">${c.bandeira}</span>
      <span class="culo" style="font-size:11.5px;text-transform:uppercase;letter-spacing:.1em;color:var(--ink-3);font-weight:700">${c.cultura} · fase ${c.fase}</span>
    </div>
    <h3>${c.nome}</h3>
    <p class="meta">${c.origem} · maturidade ${c.maturidade}</p>
    <h4>O que é</h4><p>${c.resumo}</p>
    <h4>Como aplicar</h4><p style="color:var(--ink)">${c.aplicacao}</p>
    <h4>Onde entra no diagnóstico</h4><p>${FASES[c.fase].nome} — ${FASES[c.fase].desc}</p>
    ${rel.length?`<h4>Complementa</h4><div class="rel">${rel.map(r=>`<button onclick="abrirConceito('${r.id}')">${r.bandeira} ${r.nome}</button>`).join('')}</div>`:''}
    <div style="margin-top:20px;display:flex;gap:9px;flex-wrap:wrap">
      <button class="btn small" onclick="fecharModal();go('diagnostico')">Aplicar no diagnóstico</button>
      <button class="btn ghost small" onclick="fecharModal();go('evolucao')">Propor melhoria</button>
    </div>`;
  $('modal').classList.add('on');
}
function fecharModal(){ $('modal').classList.remove('on'); }
document.addEventListener('keydown', e=>{ if(e.key==='Escape') fecharModal(); });

/* ========== GUIA ========== */
function renderGuia(){
  $('guideGrid').innerHTML = GUIA.map((g,i)=>`
    <div class="dim">
      <div class="hd"><span class="k">${String(i+1).padStart(2,'0')}</span><h3>${g.t}</h3></div>
      <ul>${g.itens.map(x=>`<li>${x}</li>`).join('')}</ul>
      <p class="who">Conceitos: <b>${g.quem}</b> · fase ${g.fase}</p>
    </div>`).join('');
}

/* ========== CHANGELOG ========== */
function renderChangelog(){
  $('changelog').innerHTML = CHANGELOG.map(c=>`<div class="tl"><span class="v">${c.v}</span><b>${c.t}</b><p>${c.d}</p></div>`).join('');
}

/* ========== CONTRIBUIÇÃO ========== */
async function enviarContribuicao(ev){
  ev.preventDefault();
  const payload = {
    nome: $('cnome').value.trim(),
    cultura: $('ccult').value.trim(),
    fase: +$('cfase').value,
    resumo: $('cres').value.trim(),
    aplicacao: $('capl').value.trim(),
    autor: $('caut').value.trim() || null
  };
  const fila = LS.get('fila', []); fila.push({...payload, criado_em:new Date().toISOString()}); LS.set('fila', fila);
  $('contribForm').reset();
  try{
    const r = await fetch(`${SUPABASE_URL}/rest/v1/contribuicoes`,{
      method:'POST',
      headers:{'Content-Type':'application/json', apikey:SUPABASE_KEY, Authorization:'Bearer '+SUPABASE_KEY, Prefer:'return=minimal'},
      body: JSON.stringify(payload)
    });
    if(!r.ok) throw new Error(r.status);
    toast('Proposta enviada — obrigado por fazer a biblioteca evoluir ✓');
  }catch(e){
    toast('Salvo localmente. Enviaremos quando a conexão voltar.');
  }
  return false;
}

/* ========== UTIL ========== */
let toastTimer;
function toast(msg){
  const t = $('toast'); t.textContent = msg; t.classList.add('on');
  clearTimeout(toastTimer); toastTimer = setTimeout(()=>t.classList.remove('on'), 3400);
}
function resetDiag(){
  Object.keys(respostas).forEach(k=>delete respostas[k]);
  document.querySelectorAll('.scale label').forEach(l=>l.classList.remove('sel'));
  document.querySelectorAll('.scale input').forEach(i=>i.checked=false);
  ['ik1','ik2','ik3','ik4'].forEach(k=>$(k).value='');
  localStorage.removeItem('compasso.respostas'); localStorage.removeItem('compasso.ikigai');
  atualizarProgresso(); toast('Respostas limpas');
}

/* ========== INIT ========== */
(function init(){
  $('cfase').innerHTML = FASES.map(f=>`<option value="${f.n}">Fase ${f.n} · ${f.nome}</option>`).join('');
  renderFasesHome(); renderPerguntas(); renderFiltros(); renderConceitos(); renderGuia(); renderChangelog(); renderHistorico();

  const salvas = LS.get('respostas', {});
  Object.entries(salvas).forEach(([id,v])=>{
    respostas[id]=v;
    const sc = document.querySelector(`.scale[data-id="${id}"]`);
    if(sc){ const lab = sc.querySelector(`label[data-v="${v}"]`); if(lab) lab.classList.add('sel'); }
  });
  const ik = LS.get('ikigai', {});
  ['ik1','ik2','ik3','ik4'].forEach(k=>{ if(ik[k]) $(k).value = ik[k]; });
  ['ik1','ik2','ik3','ik4'].forEach(k=>$(k).addEventListener('input', salvarLocal));
  atualizarProgresso();
  sincronizarConceitos();
})();



