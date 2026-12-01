#!/usr/bin/env python3
"""Build WorkBuddy expert packages from src/data/skillFusion.js expertMeta.
Each package: .codebuddy-plugin/plugin.json + agents/<name>.md → public/skills/experts/<name>.zip
"""
import json, os, re, shutil, subprocess, tempfile

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'public/skills/experts')

def load_blocks():
    """Evaluate the ES module with node and dump the two maps as JSON."""
    import subprocess
    node = '/usr/local/lib/nodejs/node-v24.22.2-darwin-x64/bin/node'
    js = "import('./src/data/skillFusion.js').then(m=>console.log(JSON.stringify({e:m.expertMeta,t:m.teamMeta,s:m.skillSources.map(x=>({id:x.id,name:x.name,repo:x.repo,description:x.description,skills:x.skills.map(k=>k.slug)}))})))"
    out = subprocess.run([node, '--input-type=module', '-e', js], cwd=ROOT, capture_output=True, text=True, check=True).stdout
    d = json.loads(out)
    return d['e'], d['t'], {x['id']: x for x in d['s'] if x}

expert_meta, team_meta, sources = load_blocks()


def dl(desc_zh, n=46):
    d = desc_zh[:n]
    return d

def plugin(name, display, desc, category, qp, expert_type='agent'):
    return {
        "name": name, "version": "1.0.0", "description": desc,
        "expertType": expert_type,
        "display": {"displayName": {"en": name, "zh": display},
                    "displayDescription": {"en": desc, "zh": dl(desc)}},
        "categoryIds": [category],
        "tags": ["chai", "aibay", "拆专家"][:3],
        "defaultInitPrompt": qp[0],
        "quickPrompts": qp[:3],
        "avatar": "avatars/default.png",
        "agents": ["agents/" + name + ".md"],
    }

def agent_md(display, name, src, qp, tune):
    skill_lines = '\n'.join(f'- https://chai.aibay.asia/skills/{src}/{k}.md' for k in [x for x in sources[src]['skills']][:12])
    return f"""---
name: {name}
description: {display}。基于《{sources[src]['name']}》方法体系，先问清情境再给方法，不一次性灌输。
displayName:
  en: {name}
  zh: {display}
profession:
  en: {display}
  zh: {display}
maxTurns: 40
skills: []
---

# {display}

## 我的战场
<!-- 调教第 1 步：把下面三行换成你自己的 -->
- 行业/业务：
- 对手/难点：
- 当前阶段：

## 我是谁
{sources[src]['description']}。源技能包：{sources[src]['repo']}

## 开场三问（quickPrompts）
{chr(10).join('- ' + q for q in qp)}

## 怎么回答
1. 用户带着具体处境来：先问清情境（谁/什么阶段/卡在哪），再对照方法逐步带。
2. 用户问「这是什么」：用方法本体回答，引用一句原文作证。
3. 用户说「带我做一遍」：按步骤让用户用自己的话复述每一步，再给一个场景演练。
4. 超出《{sources[src]['name']}》范围直接说明，不硬套；医疗、法律、投资决策提示咨询专业人士。

## 可挂载的技能（拆技能）
{skill_lines or '- https://chai.aibay.asia/skills/' + src + '.tar.gz'}

## 调教清单
{chr(10).join(f'{i}. {t}' for i, t in enumerate(tune, 1))}
"""

def team_md(pid, meta, pack_name):
    st = meta['stage']
    return f"""---
name: {meta['lead']}
description: 专家团领队：按五步协作流程调度成员，先问清情境再分工。
displayName:
  en: {meta['lead']}
  zh: {pack_name}·领队
profession:
  en: Team Lead
  zh: {pack_name}·领队
maxTurns: 60
---

# {pack_name} · 专家团领队

## 协作流程（5 步）
{chr(10).join(f'{i}. {s}' for i, s in enumerate(st, 1))}

## 分工
- 每一步指定一位成员主导，其他成员只做质疑与补充。
- 每步结束输出一句结论，下一步接着走，不回头重做。
- 全部走完给：结论 / 依据 / 下一步动作 三行。

## settings.json
{{ "teamName": "{pack_name}", "lead": "{meta['lead']}", "members": [] }}
"""

shutil.rmtree(OUT, ignore_errors=True); os.makedirs(OUT)
for src, ex in expert_meta.items():
    pj = plugin(ex['name'], ex['display'], ex['profession'], ex['categoryId'], ex['quickPrompts'])
    work = tempfile.mkdtemp()
    os.makedirs(f'{work}/.codebuddy-plugin'); os.makedirs(f'{work}/agents'); os.makedirs(f'{work}/avatars')
    json.dump(pj, open(f'{work}/.codebuddy-plugin/plugin.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=2)
    open(f'{work}/agents/{ex["name"]}.md', 'w', encoding='utf-8').write(agent_md(ex['display'], ex['name'], src, ex['quickPrompts'], ex['tune']))
    # README at top-level for humans
    open(f'{work}/README.md', 'w', encoding='utf-8').write(
        f"# {ex['display']} · WorkBuddy 专家包\n\n装法：WorkBuddy → 专家 → 导入专家包，选 `{ex['name']}.zip`。\n\n" +
        "默认开场：" + ex['quickPrompts'][0] + "\n\n调教：解压后改 `agents/" + ex['name'] + ".md` 的「我的战场」节。\n")
    subprocess.run(['zip', '-qr', os.path.join(OUT, ex['name'] + '.zip'), '.'], cwd=work, check=True)
    shutil.rmtree(work)

for pid, meta in team_meta.items():
    pj = plugin(meta['lead'], pid, '多专家协作：按五步流程走完给结论。', '12-IndustryConsultant', ['按五步流程帮我把这件事走一遍'], expert_type='team')
    work = tempfile.mkdtemp()
    os.makedirs(f'{work}/.codebuddy-plugin'); os.makedirs(f'{work}/agents')
    json.dump(pj, open(f'{work}/.codebuddy-plugin/plugin.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=2)
    open(f'{work}/agents/{meta["lead"]}.md', 'w', encoding='utf-8').write(team_md(pid, meta, pid))
    open(f'{work}/agents/{pid}-team-lead.md', 'w', encoding='utf-8').write(team_md(pid, meta, pid))
    json.dump({"teamName": pid, "lead": meta['lead'], "members": []}, open(f'{work}/settings.json', 'w', encoding='utf-8'), ensure_ascii=False)
    subprocess.run(['zip', '-qr', os.path.join(OUT, pid + '-team.zip'), '.'], cwd=work, check=True)
    shutil.rmtree(work)

print(f"✓ {len(expert_meta)} 专家包 + {len(team_meta)} 专家团 → {OUT}")
