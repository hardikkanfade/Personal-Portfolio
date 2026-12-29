import hashlib,sqlite3,json,re,sys,pathlib
P=pathlib.Path
db=sqlite3.connect('portfolio.sqlite')
db.execute('create table if not exists entries(slug text primary key, section text, title text, category text, kind text, date text, body text, lang text, repo text)')
db.row_factory=sqlite3.Row
rows=[dict(x) for x in db.execute('select * from entries')]
projects={r['slug']:dict(r) for r in db.execute('select * from project_info')}
for r in db.execute('select * from details'):
 item=projects[r['slug']]
 item.update(dict(r))
 for field in ('features','screens'):item[field]=json.loads(item[field])
for x in rows:
 if x['section']=='projects':x.update(projects[x['slug']])
print(len(rows))
P('dist/data.js').write_text('const entries='+json.dumps(rows),encoding='utf8')
version=hashlib.sha256(b''.join(P('dist',f).read_bytes() for f in ['app.js','data.js','style.css','space.js'])).hexdigest()[:12]
for route in ['','about','projects','certificates','research','contact']+[x['section']+'/'+x['slug'] for x in rows]:
 path=P('dist')/route
 path.mkdir(parents=True,exist_ok=True)
 (path/'index.html').write_text(f'<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Hardik Kanfade</title><link rel="stylesheet" href="/style.css?v={version}"><body><script src="/data.js?v={version}"></script><script src="/app.js?v={version}"></script><script src="/space.js?v={version}"></script></body></html>')
