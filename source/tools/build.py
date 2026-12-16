import json,base64,os,glob
R=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..')+'/'
OUT=os.path.join(R,'..')+'/'
FONTS='<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Noto+Sans+Thai:wght@500;600;700&family=Poppins:ital,wght@0,500;0,600;0,700;1,600;1,700&display=swap">'
def uri(f): return 'data:image/webp;base64,'+base64.b64encode(open(R+'art/'+f,'rb').read()).decode()
EL=['candelabra','rose','quill','flourish','ribbon','masq','glasses','piano','banner']
geo=json.load(open(R+'art/geo.json'))
art={'chars':{k:uri(f'p-{k}-lit.webp') for k in ['A','B','C','D']},
     'dancers':{'balletman':uri('d-balletman.webp'),'ballerina':uri('p-ballerina-lit.webp'),'couple':uri('d-couple.webp'),'flapper':uri('d-flapper.webp')},
     'intro':{'full':uri('intro-full.webp'),'empty':uri('intro-empty.webp'),'host':uri('host-poster.webp')},
     'stage':uri('stage-bg.webp'),'velvet':uri('velvet.webp'),'geo':geo,
     'el':{k:uri(f'e-{k}.webp') for k in EL}}
js=open(R+'src/app.js').read().replace('/*ART*/null',json.dumps(art)).replace('  /*CONTENT*/\n',open(R+'src/content.js').read())
css=open(R+'src/bundle.css').read(); t=json.load(open(R+'src/tokens.json'))
root=':root{'+''.join(f'--{c["name"]}:{c["value"]};' for c in t['color']['tokens'])
for fam in ('spacing','radius','shadow'): root+=''.join(f'--{c["name"]}:{c["value"]};' for c in t[fam]['tokens'])
root+=''.join(f'--font-{k}:{v};' for k,v in t['type']['families'].items())+'color-scheme:dark}'
style=f'<style>{root}\nhtml,body{{margin:0}}body{{background:var(--midnight);color:var(--cream)}}\n{css}</style>'
guard="<script>window.onerror=function(m,s,l){var q=document.getElementById('quiz');if(q&&!q.querySelector('.op'))q.innerHTML='<p style=\"padding:24px;font:16px sans-serif;color:#F8E5C2\">เปิดหน้านี้ไม่สำเร็จ: '+m+' (line '+l+')<br>ลองรีเฟรช หรือแคปหน้าจอนี้ส่งให้ทีมงาน</p>';};</script>"
body=f'<div id="quiz"><p style="padding:24px;font:16px sans-serif;color:#F8E5C2;text-align:center">กำลังเปิดม่าน… ถ้าหน้านี้ค้าง ลองรีเฟรชอีกครั้ง</p></div>\n{guard}\n<script>{js}</script>\n<script>CCDOpera.mountQuiz(document.getElementById(\'quiz\'));</script>'
desc='ตอบ 10 องก์ แล้วดูว่าในทีมแข่งเคส คุณคือ The Strategist, The Situation Analyst, The Financial Planner หรือ The Researcher — CCD 2027'
open(OUT+'index.html','w').write(f'''<!doctype html>
<html lang="th">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>คุณคือใครบนเวทีเคสคอมพ์? · CCD 2027</title>
<meta name="description" content="{desc}">
<meta property="og:title" content="คุณคือใครบนเวทีเคสคอมพ์? · CCD 2027">
<meta property="og:description" content="{desc}">
<meta name="theme-color" content="#151249">
{FONTS}
{style}
</head>
<body>
{body}
</body>
</html>''')
print('built index.html', len(js))
