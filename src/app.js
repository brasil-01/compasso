<script>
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

const CONCEITOS = /*__CONCEITOS__*/[];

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
</script>
</body>
</html>
