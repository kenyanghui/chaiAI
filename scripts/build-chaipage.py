#!/usr/bin/env python3
"""
拆页 → WorkBuddy Skill 生成器（v3，真内容版）
输入: /tmp/chai2/memoirs/*.json.gz + src/data/hotBooks.js 的拆页元数据
输出: public/skills/chaipage/<slug>/SKILL.md（每拆页一个目录，WorkBuddy「上传技能」可直接吃）
      public/skills/chaipage/index.json（供页面渲染 + 打包 zip）
      src/data/skills.js（替换 v2 空壳数据，带 slug/下载链接/步骤/触发）
"""
import json, gzip, glob, re, os, sys, hashlib

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MEMOIR_DIR = os.environ.get('MEMOIR_DIR', '/tmp/chai2/memoirs')
OUT_DIR = os.path.join(ROOT, 'public/skills/chaipage')

def reset_out():
    import shutil, subprocess
    if os.path.isdir(OUT_DIR): shutil.rmtree(OUT_DIR)
    os.makedirs(OUT_DIR)

def load_hotbooks():
    raw = open(os.path.join(ROOT, 'src/data/hotBooks.js'), encoding='utf-8').read()
    s = raw.find('const hotBooks = ['); e = raw.rfind(']')
    return json.loads(raw[s + len('const hotBooks = '):e + 1])

def section(text, label):
    if not text: return ''
    lab = re.escape(label)
    m = re.search(rf'【{lab}[^】]*】\s*([\s\S]*?)(?=\n\s*【[^】]+】|\n\s*\*\*\(?[A-Za-z]|##|\n---|$)', text, re.I)
    if m: return m.group(1).strip()
    m = re.search(rf'\(?\*\*{lab}\*\*\)?\s*[：:]?\s*([\s\S]*?)(?=\n\s*\*\*\(?[A-Za-z]|\n\s*【[^】]+】|##|\n---|$)', text, re.I)
    if m: return m.group(1).strip()
    m = re.search(rf'^{lab}[：:]\s*([\s\S]*?)(?=\n[A-Za-z一-鿿]+[：:]|##|\n---|$)', text, re.I | re.M)
    return m.group(1).strip() if m else ''

def steps_from(text):
    """Split '1、x；2、y' (inline) and '1. x\n2. y' (multiline) into steps."""
    if not text: return []
    t = re.sub(r'\*\*', '', text)
    t = re.sub(r'^\s*(?:第)?[一二三四五六七八九十]+\s*[、.．)）:：]\s*', lambda m: m.group(0), t, flags=re.M)
    # split on N、 / N. / N） at line start OR after ；/。/newline
    parts = re.split(r'(?:^|(?<=[；;。\n])\s*|\n\s*)[（(]?(\d{1,2})[）)]?\s*[、.．)）:：]\s*', t)
    # parts: [pre, num, body, num, body, ...]
    out = []
    if len(parts) >= 3:
        for i in range(1, len(parts) - 1, 2):
            s = parts[i + 1].strip().strip('；;。 \n').lstrip('：:，, ').strip()
            if len(s) >= 6 and s not in out: out.append(s)
    if len(out) >= 2: return out
    # Chinese 第N步
    out = []
    for m in re.finditer(r'第[一二三四五六七八九十]步[：:]\s*([^\n]{4,})', t):
        if m.group(1) not in out: out.append(m.group(1).strip())
    return out if len(out) >= 2 else []

def clean(s):
    if not s: return ''
    s = re.sub(r'&quot;', '"', s); s = re.sub(r'&amp;', '&', s)
    s = re.sub(r'<[^>]+>', '', s)
    s = re.sub(r'\n{3,}', '\n\n', s).strip()
    return s

def deno(s):
    return re.sub(r'[（(]?\d{1,2}[）)]?\s*[、.．)）:：]\s*', ' ', s or '').strip()

def truncate(s, n):
    s = clean(s)
    return s if len(s) <= n else s[:n].rstrip() + '…'

def slugify(s):
    s = re.sub(r'[\s:：,，.。!！?？"「」『』【】()（）·\-—/]', '', s)
    s = re.sub(r'[^a-zA-Z0-9一-鿿]', '', s).lower()[:30]
    return s or 'skill'

def pick_signals(where, learn_goal):
    """A2 触发情境：只取「适合…」「当…」「…时」这类短语，不取编号正文。"""
    src = ' '.join([where or '', learn_goal or ''])
    src = re.sub(r'[（(]?\d{1,2}[）)]?\s*[、.．)）:：]', ' ', src)
    sig = []
    for m in re.finditer(r'(?:当|如果|若是|遇到|面对|适合)[^；;。\n]{3,40}', src):
        t = m.group(0).strip(' ，,')
        if m.start() > 0 and src[m.start() - 1] in '不': continue
        if 4 <= len(t) <= 40 and t not in sig: sig.append(t)
    return sig[:5]

def build(book, memoir, text):
    quote = clean(text.get('quote', ''))
    explains = clean(text.get('explains', ''))
    interaction = clean(text.get('interaction', ''))
    what = section(explains, 'what')
    why = section(explains, 'why')
    how = section(explains, 'how')
    where = section(explains, 'where')
    a1 = section(interaction, 'a1'); a2 = section(interaction, 'a2'); a3 = section(interaction, 'a3')
    goal = clean(memoir.get('learnGoal') or '')
    prologue = clean(memoir.get('prologue') or '')

    steps = steps_from(how) or steps_from(what)
    if not steps and goal:
        m = re.search(r'[「“]([^」”]{4,40})[」”]', goal)
        if m: steps = [f'按《{m.group(1)}》的方法执行：{truncate(what or goal, 80)}']
    if not steps and what:
        steps = [truncate(what, 160)]

    # R: 原文（优先 quote，否则 remark）
    r_src = quote or clean(memoir.get('remark') or '')
    r_src = re.sub(r'^\s*R\s*[:：]?\s*原文拆页[^\n]*\n', '', r_src)
    page = ''
    pm = re.search(r'(P\.?\s*\d+|第\s*\d+\s*页)', quote[:80])
    if pm: page = pm.group(1)
    signals = pick_signals(where, goal)
    return dict(
        topic=memoir['topic'], level=re.split(r'[,，]', book.get('tags') or '' if isinstance(book.get('tags'), str) else ', '.join(book.get('tags') or []))[0], source=book.get('author', ''),
        r=r_src, page=page, what=what, why=why, how=how, where=where,
        a1=a1, a2=a2, a3=a3, goal=goal, prologue=prologue, steps=steps, signals=signals,
    )

def skill_md(book, memoir, d):
    slug = slugify(memoir['topic'])
    name = f'chai-{slug}'
    desc_lines = []
    if d['goal']: desc_lines.append(f"学习者目标：{truncate(d['goal'], 140)}")
    if d['what']: desc_lines.append('这是什么：' + truncate(deno(d['what']), 140))
    if d['signals']: desc_lines.append('触发情境：' + '；'.join(d['signals'][:4]))
    desc_lines.append(f"不适用于：与「{memoir['topic']}」无关的一般性问答。")
    fm = ['---', 'name: ' + name, 'description: |']
    fm += ['  ' + l for l in desc_lines]
    fm += [f"source_book: 《{book['title']}》 {book.get('author', '')}".rstrip(),
           f"source_level: {d['level']}  作者：{d['source']}".rstrip(),
           f"tags: [chai, {d['level'] or 'chaipage'}]",
           'related_skills: []', '---', '']
    body = [f"# {d['topic']} · 教练技能", '']
    if d['r']:
        body += ['## R — 原文', '> ' + d['r'][:1200].replace('\n', '\n> '), '', f"— 《{book['title']}》{(' ' + d['page']) if d['page'] else ''}", '']
    body += ['## I — 方法论骨架（AI 按此执行）']
    if d['what']: body += ['**是什么**：' + deno(d['what']), '']
    body.append('**怎么做**：')
    for i, s in enumerate(d['steps'], 1): body.append(f'{i}. {truncate(s, 300)}')
    body.append('')
    if d['why']: body += ['### 不做的坏处', truncate(d['why'], 500), '']
    if d['a1']: body += ['## A1 — 案例', truncate(d['a1'], 900), '']
    body += ['## A2 — 触发场景 ★']
    if d['where']: body += ['### 适用场景', truncate(d['where'], 500), '']
    if d['a2']: body += ['### 拆书家的应用示范', truncate(d['a2'], 700), '']
    if d['signals']: body += ['### 语言信号'] + [f'- {s}' for s in d['signals']]
    body += ['', '## B — 边界', f"- 只覆盖「{d['topic']}」这一个拆页；超出范围直接说明，不硬套。",
             '- 涉及医疗、法律、投资决策时提示咨询专业人士。', '',
             '## 怎么用我',
             '1. 用户带着具体处境来：先问清情境，再对照 I 的步骤逐步带，不一次性灌输。',
             '2. 用户问「这是什么」：用 I 回答，引用 R 原文一句作证。',
             '3. 具体的事先翻 A1/A2 案例，找最像的一两条，讲那一次的情况。',
             '4. 用户说「带我做一遍」：按步骤让用户用自己的话复述每一步，再给 A3 式场景演练。', '']
    if d['a3']: body += ['<details><summary>A3 现场演练记录</summary>', '', truncate(d['a3'], 1200), '', '</details>', '']
    return name, '\n'.join(fm + body)

def main():
    reset_out()
    books = load_hotbooks()
    packs, n_ok, n_all = [], 0, 0
    seen = {}
    for b in books:
        items = []
        for mm in b.get('memoirs', []):
            p = os.path.join(MEMOIR_DIR, f"{mm['id']}.json.gz")
            if not os.path.exists(p): continue
            m = json.load(gzip.open(p))
            texts = m.get('texts') or []
            if not texts: continue
            d = build(b, m, texts[0])
            if not d['steps'] or (not d['r'] and not d['what']): continue
            slug = slugify(mm['topic'])
            while slug in seen: slug = slug[:28] + '-' + hashlib.md5(str(mm['id']).encode()).hexdigest()[:4]
            seen[slug] = 1
            name, md = skill_md(b, m, d)
            os.makedirs(os.path.join(OUT_DIR, slug), exist_ok=True)
            open(os.path.join(OUT_DIR, slug, 'SKILL.md'), 'w', encoding='utf-8').write(md)
            n_ok += 1
            items.append(dict(name=mm['topic'], slug=slug, level=d['level'], steps=d['steps'][:8],
                              quote=truncate(d['what'] or d['r'], 120), source=d['source'], topic=mm['topic']))
        n_all += len(items)
        if items:
            packs.append(dict(id=f"chaipage-{slugify(b['title'])}", name=f"{b['title']} · 技能包",
                              author=b.get('author', ''), book=b['title'], description=truncate(b.get('intro', ''), 120), items=items))
    json.dump(packs, open(os.path.join(OUT_DIR, 'index.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    import subprocess
    for pk in packs:
        for it in pk['items']:
            subprocess.run(['zip', '-qr', os.path.join(OUT_DIR, it['slug'] + '.zip'), 'SKILL.md'], cwd=os.path.join(OUT_DIR, it['slug']), check=True)
    js = ('// Auto-generated by scripts/build-chaipage.py v3 — 拆页 → WorkBuddy Skill（真内容版）\n'
          '// 每个技能对应 public/skills/chaipage/<slug>/SKILL.md\n\nconst skills = '
          + json.dumps(packs, ensure_ascii=False, indent=2) + '\n\nexport default skills\n')
    open(os.path.join(ROOT, 'src/data/skills.js'), 'w', encoding='utf-8').write(js)
    print(f'✓ {len(packs)} 技能包 / {n_ok} 个 SKILL.md → {OUT_DIR}')

if __name__ == '__main__':
    main()
