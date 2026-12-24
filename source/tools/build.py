import json,base64,os,glob
R=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..')+'/'
OUT=os.path.join(R,'..')+'/'
FONTS='<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Noto+Sans+Thai:wght@500;600;700&family=Poppins:ital,wght@0,500;0,600;0,700;1,600;1,700&display=swap">'
def uri(f): return 'data:image/webp;base64,'+base64.b64encode(open(R+'art/'+f,'rb').read()).decode()
V='v2/'
art={'chars':{k:uri(V+f'char-{k}.webp') for k in 'ABCD'},
     'tickets':{k:uri(V+f'ticket-{k}.webp') for k in 'ABCD'},
     'dancers':{'ballerina':uri(V+'ballerina.webp'),'pianist':uri(V+'pianist.webp'),'couple':uri(V+'couple.webp')},
     'stage':{'open':uri(V+'stage-open.webp'),'curtainL':uri(V+'curtain-l.webp'),'curtainR':uri(V+'curtain-r.webp'),'frame':uri(V+'frame.webp')},
     # the little stage from the host artwork; the host stands in its pool of light (percent of the stage box)
     'mini':{'src':uri(V+'mini-stage.webp'),'w':856,'h':898,'hx':21.96,'hy':25.95,'hw':55.96},
     'host':uri(V+'host.webp'),
     'petals':[uri(V+f'petal-{j}.webp') for j in range(12)]}
js=open(R+'src/app.js').read().replace('/*ART*/null',json.dumps(art)).replace('  /*CONTENT*/\n',open(R+'src/content.js').read())
css=open(R+'src/bundle.css').read(); t=json.load(open(R+'src/tokens.json'))
root=':root{'+''.join(f'--{c["name"]}:{c["value"]};' for c in t['color']['tokens'])
for fam in ('spacing','radius','shadow'): root+=''.join(f'--{c["name"]}:{c["value"]};' for c in t[fam]['tokens'])
root+=''.join(f'--font-{k}:{v};' for k,v in t['type']['families'].items())+'color-scheme:dark}'
style=f'<style>{root}\nhtml,body{{margin:0}}body{{background:var(--midnight);color:var(--cream)}}\n{css}</style>'
guard="<script>window.onerror=function(m,s,l){var q=document.getElementById('quiz');if(q&&!q.querySelector('.op'))q.innerHTML='<p style=\"padding:24px;font:16px sans-serif;color:#F8E5C2\">เปิดหน้านี้ไม่สำเร็จ: '+m+' (line '+l+')<br>ลองรีเฟรช หรือแคปหน้าจอนี้ส่งให้ทีมงาน</p>';};</script>"
body=f'<div id="quiz"><p style="padding:24px;font:16px sans-serif;color:#F8E5C2;text-align:center">กำลังเปิดม่าน… ถ้าหน้านี้ค้าง ลองรีเฟรชอีกครั้ง</p></div>\n{guard}\n<script>{js}</script>\n<script>CCDOpera.mountQuiz(document.getElementById(\'quiz\'));</script>'
import urllib.parse
SITE='https://whoruinccdcasecomp.netlify.app/'  # change this if the site moves; link previews need the full address
ICON='data:image/svg+xml,'+urllib.parse.quote(open(R+'art/meta/icon.svg').read().strip())
desc='ตอบ 10 องก์ แล้วดูว่าในทีม case competition คุณคือ The Strategist, The Situation Analyst, The Financial Planner หรือ The Researcher — CCD 2027'
open(OUT+'index.html','w').write(f'''<!doctype html>
<html lang="th">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>คุณคือใครบนเวที case competition? · CCD 2027</title>
<meta name="description" content="{desc}">
<meta property="og:title" content="คุณคือใครบนเวที case competition? · CCD 2027">
<meta property="og:description" content="{desc}">
<meta property="og:type" content="website">
<meta property="og:url" content="{SITE}">
<meta property="og:image" content="{SITE}og.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="เวทีโรงละคร CCD 2027 กับคำถาม คุณคือใครบนเวที case competition?">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:image" content="{SITE}og.jpg">
<meta name="theme-color" content="#151249">
<link rel="icon" href="{ICON}">
<link rel="apple-touch-icon" href="apple-touch-icon.png">
{FONTS}
{style}
</head>
<body>
{body}
</body>
</html>''')
print('built index.html', len(js))
