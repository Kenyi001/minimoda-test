import sqlite3,re
db=sqlite3.connect(':memory:'); db.executescript(open('minimoda.sql').read())
txt=open('consultas.sql').read()
blocks=re.findall(r'-- (.*?)\n(.*?;)',txt,re.S)
out=[]
for title,q in blocks:
    cur=db.execute(q); cols=[d[0] for d in cur.description]; rows=cur.fetchall()
    out.append(f"### {title}\n\n```sql\n{q.strip()}\n```\n\n**{len(rows)} fila(s)**\n\n| "+" | ".join(cols)+" |\n|"+"---|"*len(cols)+"\n"+"\n".join("| "+" | ".join('NULL' if v is None else str(v) for v in r)+" |" for r in rows)+"\n")
open('resultados.md','w').write("\n".join(out)); print("\n".join(out))
