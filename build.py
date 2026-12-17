#!/usr/bin/env python3
"""
Build do Compasso.

Fontes:
  src/layout.html   -> <head> + CSS + header
  src/views.html    -> markup das 6 telas (Início, Diagnóstico, Radar, 12 pontos, Conceitos, Evolução)
  src/app.js        -> lógica (fases, perguntas, radar, biblioteca, histórico, contribuições)
  src/shell.html    -> casca usada no deploy (carrega app.css/app.js)
  conceitos.json    -> biblioteca de conceitos (fonte de verdade; espelha a tabela public.conceitos)

Saídas:
  index.html        -> arquivo único, autocontido (funciona offline, é o que você abre/baixa)
  dist/index.html   -> casca para hospedagem (Vercel)
  dist/app.css      -> estilos
  dist/app.js       -> markup + lógica + dados
"""
import json, pathlib

ROOT = pathlib.Path(__file__).parent
SRC = ROOT / 'src'

layout = (SRC / 'layout.html').read_text()
views = (SRC / 'views.html').read_text()
app = (SRC / 'app.js').read_text()
shell = (SRC / 'shell.html').read_text()
conceitos = json.loads((ROOT / 'conceitos.json').read_text())
conceitos_min = json.dumps(conceitos, ensure_ascii=False, separators=(',', ':'))

# ---- arquivo único (autocontido) ----
single = layout + '\n' + views + '\n' + app.replace('/*__CONCEITOS__*/[]', conceitos_min)
(ROOT / 'index.html').write_text(single)

# ---- build para hospedagem ----
dist = ROOT / 'dist'
dist.mkdir(exist_ok=True)
css = layout.split('<style>')[1].split('</style>')[0].strip()
(dist / 'app.css').write_text(css)

markup = layout.split('</style>')[1].strip() + '\n' + views.strip()
js = "/* Compasso · build gerado por build.py — edite src/ e rode o build */\n"
js += "document.getElementById('app').innerHTML = " + json.dumps(markup, ensure_ascii=False) + ";\n"
js += app.replace('<script>', '').replace('</script>', '').replace('</body>', '').replace('</html>', '')
js = js.replace('/*__CONCEITOS__*/[]', conceitos_min)
(dist / 'app.js').write_text(js)
(dist / 'index.html').write_text(shell)

print(f'index.html      {len(single):>7} bytes  ({len(conceitos)} conceitos embutidos)')
print(f'dist/app.css    {len(css):>7} bytes')
print(f'dist/app.js     {len(js):>7} bytes')
print(f'dist/index.html {len(shell):>7} bytes')
