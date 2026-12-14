import { motion } from 'framer-motion'

const ARTICLE_URL = 'https://mp.weixin.qq.com/s/loBgeI36C7hzWJ9JsMQ7xw'

const methods = [
  { code: 'I.A.Q.', name: '探勘资源', desc: '学会提出更好的问题，找到真正有价值的信息。' },
  { code: 'D.A.R.T.', name: '双擎推演', desc: '不急着接受 AI 的答案，而是检验假设、发现漏洞、形成更可靠的判断。' },
  { code: 'P.I.P.E.', name: '资产封装', desc: '把自己的经验、流程和质量标准整理成可以反复使用的方法。' },
  { code: 'F.U.E.L.', name: '系统循环', desc: '让每一次工作产生的新经验，成为下一次改进的基础。' },
]

const painPoints = [
  '咨询报告反复重做', '课程开发难以复用', '教练获客与服务跟进耗时', '学到的知识用不起来', '管理信息难以辨别',
  '销售跟进容易遗漏', '职场工作反复从头做', '招聘事务繁杂', '企业服务交付质量波动',
]

const cases = [
  { who: '课程研发学员', what: '做出了「课程开发搭子」', result: '据其个人记录，课件开发周期由 1—1.5 个月缩短至 1—1.5 周，最后的专业判断和质量完善仍由人完成。' },
  { who: '社群运营学员', what: '把用户干预方法带回真实社群测试', result: '根据用户的实际反应继续修改，让方法在真实场景里长出来。' },
]

const workshopExamples = [
  { who: '教练', what: '将会谈记录连接到行动追踪流程' },
  { who: '培训师', what: '把知识库与课程研发助手连接起来' },
  { who: '职场人', what: '从语音备忘、会议纪要到待办事项建立工作流程' },
]

const pathSteps = [
  { n: '5 天', t: '线上翻转学习', d: '提前建立认知，找到一个值得解决的真实问题，带着任务进入课堂。' },
  { n: '2 天', t: '线下学习 · 赵周老师主讲', d: '围绕真实任务展开高密度的人机协作训练，形成自己的方法或资产初版。' },
  { n: '100 天', t: '资产着陆陪跑', d: '将初版成果带回真实场景，试用、记录反馈、修补和迭代，并结合实践资源继续完善，最终整理成果并进行路演分享。' },
]

const enrollInfo = [
  ['课程名称', 'RIA 认证 AI 知识架构师（RIA 3.0）'],
  ['主讲老师', '赵周 ｜「AI 时代元能力®双环模型」提出者'],
  ['实践支持', '杨辉 ｜ 混沌学园 AI 创新领教，具有二十年企业服务与科技创业经验'],
  ['时间', '2027 年 1 月 9 日—10 日'],
  ['地点', '广州'],
  ['学习安排', '5 天线上翻转学习 ｜ 2 天线下学习 ｜ 100 天陪跑'],
  ['课程费用', '4780 元'],
]

const pastReads = [
  '想做一人公司？先看看这 6 项工作能不能交给 AI',
  'AI 已经把答案给你了，后来怎样了？',
  'AI 时代，真正拉开人与人差距的，是如何向 AI 提问',
  'AI 越来越强大，我们应该重新学习什么？',
]

function SectionHeading({ eyebrow, title, desc }) {
  return (
    <div className="max-w-3xl mb-10">
      <div className="text-[12px] tracking-[0.2em] uppercase font-semibold text-[#0071e3] mb-3">{eyebrow}</div>
      <h2 className="text-[30px] sm:text-[38px] font-bold tracking-tight leading-tight">{title}</h2>
      {desc && <p className="mt-4 text-[15px] sm:text-[16px] leading-relaxed text-[#6e6e73]">{desc}</p>}
    </div>
  )
}

function CopyWeChat({ label = '复制微信号 ikoning365 · 报名咨询' }) {
  return (
    <button
      type="button"
      onClick={() => { try { navigator.clipboard?.writeText('ikoning365') } catch (e) {} }}
      className="inline-flex items-center justify-center rounded-full bg-[#0071e3] hover:bg-[#0077ed] text-white text-[15px] font-semibold px-6 py-3 transition-colors"
    >
      {label}
    </button>
  )
}

export default function TrainingCamp() {
  return (
    <div className="min-h-screen bg-white text-[#1d1d1f]">
      <nav className="max-w-6xl mx-auto px-4 py-5 flex items-center justify-between">
        <a href="/workshops" className="text-[13px] text-[#6e6e73] hover:text-[#0071e3]">← 返回拆工坊</a>
        <a href="#signup" className="text-[13px] font-semibold text-[#0071e3]">报名咨询 →</a>
      </nav>

      {/* Hero */}
      <header className="bg-[#f5f5f7] overflow-hidden">
        <div className="max-w-6xl mx-auto px-4 pt-10 pb-16 sm:pt-16 sm:pb-20 grid gap-12 lg:grid-cols-[1fr_390px] items-center">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#0071e3]/10 text-[#0071e3] text-[12px] font-semibold tracking-wide">
              广州班 · 2027 年 1 月 9—10 日 · RIA 认证
            </div>
            <h1 className="mt-6 text-[42px] sm:text-[62px] font-bold tracking-[-0.035em] leading-[1.08]">
              用 100 天，<br /><span className="text-[#0071e3]">打造自己的 AI 工作系统</span>
            </h1>
            <p className="mt-6 text-[19px] sm:text-[24px] font-semibold leading-snug max-w-2xl">
              RIA 认证 AI 知识架构师（RIA 3.0 课程）· 广州班
            </p>
            <p className="mt-4 text-[15px] sm:text-[16px] font-semibold leading-relaxed max-w-2xl">
              从想清楚，到做出来，再到真正用起来。
            </p>
            <p className="mt-3 text-[15px] sm:text-[16px] leading-relaxed text-[#6e6e73] max-w-2xl">
              这一次，除了赵周老师主讲的核心课程，还将结合拆 AI 工作坊的实践资源和杨辉老师的一对一业务咨询，把课堂上学到的方法应用到实际工作中。
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <CopyWeChat />
              <a href={ARTICLE_URL} target="_blank" rel="noreferrer"
                className="inline-flex items-center rounded-full bg-white border border-[#d2d2d7] px-5 py-2.5 text-[14px] text-[#1d1d1f] hover:border-[#0071e3] transition-colors">
                读公众号原文 ↗
              </a>
            </div>
            <div className="mt-6 flex flex-wrap gap-2.5">
              {['5 天线上 + 2 天线下 + 100 天陪跑', '赵周老师主讲', '拆 AI 工作坊实践资源', '一对一 AI 业务咨询'].map((item) => (
                <span key={item} className="px-3 py-1.5 rounded-full bg-white text-[12px] text-[#6e6e73]">{item}</span>
              ))}
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}>
            <div id="signup" className="bg-white rounded-[28px] p-6 sm:p-8 shadow-[0_24px_80px_rgba(0,0,0,.10)]">
              <div className="text-[12px] tracking-[0.18em] uppercase font-semibold text-[#0071e3]">课程招募</div>
              <h3 className="text-[25px] font-bold mt-2">RIA 认证 AI 知识架构师</h3>
              <p className="mt-2 text-[14px] text-[#6e6e73]">2027 年 1 月 9—10 日 · 广州</p>
              <dl className="mt-5 space-y-2.5 text-[14px]">
                {enrollInfo.slice(0, 2).map(([k, v]) => (
                  <div key={k} className="flex gap-3"><dt className="shrink-0 text-[#86868b] w-[64px]">{k}</dt><dd className="text-[#1d1d1f]">{v}</dd></div>
                ))}
              </dl>
              <div className="mt-6 pt-6 border-t border-[#e8e8ed] text-center">
                <div className="text-[34px] font-bold tracking-tight">4780<span className="text-[16px] font-semibold text-[#6e6e73]"> 元</span></div>
                <div className="text-[12px] text-[#86868b] mt-1">含 5 天线上 + 2 天线下 + 100 天陪跑</div>
                <div className="mt-5"><CopyWeChat /></div>
                <p className="mt-4 text-[12px] text-[#86868b]">加微信备注「RIA 3.0」· 报满即止</p>
              </div>
            </div>
          </motion.div>
        </div>
      </header>

      {/* 01 */}
      <section className="max-w-6xl mx-auto px-4 py-16 sm:py-20">
        <SectionHeading eyebrow="01" title="为什么会用 AI，不等于真正用好了 AI？" />
        <div className="max-w-3xl space-y-4 text-[15px] sm:text-[16px] leading-relaxed text-[#424245]">
          <p>AI 工具用了不少，提示词也收藏了很多，可到了工作中，该改的方案还是要自己改，该跟进的客户还是要自己跟进。做过很多次的事情，下次还要重新向 AI 解释。</p>
          <p>能不能让 AI 用上自己的经验，接住一部分工作，把时间留给真正重要的事？</p>
          <p>比如开发一门管理课程，AI 很快就能给出大纲，但哪些案例贴近学员的处境、半天课应该重点练什么，需要人的专业判断。如果这些经验没有被整理出来，AI 只能按通用标准工作，你就不得不反复修改。</p>
        </div>
        <div className="mt-8 max-w-3xl rounded-[24px] bg-[#f5f5f7] p-6 sm:p-8">
          <h3 className="text-[20px] font-bold">AI 时代元能力®双环模型</h3>
          <p className="mt-3 text-[15px] leading-relaxed text-[#424245]">
            赵周老师提出的双环模型，帮助我们重新理解人与 AI 之间的分工：<b className="text-[#0071e3]">人主内，AI 主外。</b>
            人掌握方向、意图和关键判断，借助 AI 拓展思考的深度与广度，提升解决问题的能力。
          </p>
        </div>
        <p className="mt-10 max-w-3xl text-[15px] sm:text-[16px] leading-relaxed text-[#424245]">
          RIA 3.0 训练的不是某一种软件的操作技巧，而是四组可以迁移到不同场景的方法：
        </p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {methods.map((m, i) => (
            <motion.div key={m.code} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ delay: i * 0.06 }}
              className="rounded-[22px] border border-[#e8e8ed] p-6 hover:border-[#0071e3]/40 transition-colors">
              <div className="flex items-baseline gap-2.5">
                <span className="text-[22px] font-bold text-[#0071e3] tracking-tight">{m.code}</span>
                <span className="text-[16px] font-bold">{m.name}</span>
              </div>
              <p className="mt-2.5 text-[14px] leading-relaxed text-[#6e6e73]">{m.desc}</p>
            </motion.div>
          ))}
        </div>
        <p className="mt-8 max-w-3xl text-[15px] leading-relaxed text-[#424245]">
          不论未来使用哪一种 AI 工具，也不论你的岗位和工作内容怎样变化，这些能力都值得长期训练。
        </p>
      </section>

      {/* 02 */}
      <section className="bg-[#f5f5f7] py-16 sm:py-20">
        <div className="max-w-6xl mx-auto px-4">
          <SectionHeading eyebrow="02" title="九类人，九种卡点：100 天里，你可以做出什么？" />
          <p className="max-w-3xl text-[15px] sm:text-[16px] leading-relaxed text-[#424245]">
            你不需要先有一个宏大的 AI 项目。无论从事什么职业，都可以从手上最费力、最值得改善的一件事开始。
          </p>
          <div className="mt-6 flex flex-wrap gap-2.5 max-w-3xl">
            {painPoints.map(p => (
              <span key={p} className="px-3.5 py-2 rounded-full bg-white text-[13px] text-[#1d1d1f]">{p}</span>
            ))}
          </div>
          <p className="mt-4 max-w-3xl text-[14px] text-[#6e6e73]">——这些都是可以着手改善的真实问题。</p>
          <div className="mt-8 max-w-3xl rounded-[24px] bg-white p-6 sm:p-8 shadow-[0_12px_40px_rgba(0,0,0,.06)]">
            <p className="text-[16px] font-semibold leading-relaxed">
              借一件真实的工作，练的是同一种能力：把自己的经验、判断和方法整理出来，变成 AI 能协助、自己能复用的工作系统。
            </p>
            <p className="mt-3 text-[14px] leading-relaxed text-[#6e6e73]">如果你正在探索一人公司（OPC），也可以从其中一个业务环节开始，逐步验证，再按需扩展。</p>
          </div>
          <h3 className="mt-12 text-[22px] font-bold">往期学员做了什么</h3>
          <div className="mt-5 grid gap-4 sm:grid-cols-2 max-w-3xl">
            {cases.map((c, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.06 }}
                className="rounded-[22px] bg-white p-6">
                <div className="text-[12px] text-[#86868b]">{c.who}</div>
                <div className="mt-1 text-[16px] font-bold">{c.what}</div>
                <p className="mt-2 text-[14px] leading-relaxed text-[#6e6e73]">{c.result}</p>
              </motion.div>
            ))}
          </div>
          <p className="mt-8 max-w-3xl text-[15px] leading-relaxed text-[#424245]">
            这些变化的价值，不只是完成了一次任务，而是留下了下次还能用的方法。
          </p>
        </div>
      </section>

      {/* 03 */}
      <section className="max-w-6xl mx-auto px-4 py-16 sm:py-20">
        <SectionHeading eyebrow="03" title="广州班特别安排：从学会方法到落地应用" />
        <p className="max-w-3xl text-[15px] sm:text-[16px] leading-relaxed text-[#424245]">
          很多人学习 AI 之后遇到的困难，并不是听不懂，而是回到工作中，不知道怎样把想法真正做出来。
        </p>
        <div className="mt-8 grid gap-5 lg:grid-cols-2">
          <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="rounded-[24px] border border-[#e8e8ed] p-6 sm:p-8">
            <div className="text-[12px] tracking-[0.18em] uppercase font-semibold text-[#0071e3]">拆 AI 工作坊实践资源</div>
            <h3 className="mt-2 text-[20px] font-bold">四大模块 · 18 讲</h3>
            <p className="mt-3 text-[14px] leading-relaxed text-[#6e6e73]">
              在原有 100 天资产着陆陪跑的基础上，接入每周开展的拆 AI 工作坊实践资源，为学员提供进一步动手探索的机会。
            </p>
            <p className="mt-3 text-[14px] leading-relaxed text-[#6e6e73]">
              工作坊采用<b className="text-[#1d1d1f]">「开通—连接—自动化」</b>的实践方式：
            </p>
            <ul className="mt-3 space-y-2">
              {workshopExamples.map(e => (
                <li key={e.who} className="text-[14px] leading-relaxed text-[#424245]">
                  <b>{e.who}</b>：{e.what}
                </li>
              ))}
            </ul>
            <p className="mt-3 text-[14px] leading-relaxed text-[#6e6e73]">你可以按自己的任务选择适合的内容。</p>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.08 }}
            className="rounded-[24px] bg-[#1d1d1f] text-white p-6 sm:p-8">
            <div className="text-[12px] tracking-[0.18em] uppercase font-semibold text-[#64d2ff]">一对一 AI 业务咨询</div>
            <h3 className="mt-2 text-[20px] font-bold">杨辉老师主导</h3>
            <p className="mt-3 text-[14px] leading-relaxed text-white/70">
              帮助有具体应用需求的学员梳理：
            </p>
            <ul className="mt-3 space-y-2 text-[14px] leading-relaxed text-white/85">
              <li>哪一环最值得先做？</li>
              <li>哪些判断必须由人保留？</li>
              <li>怎样从一个最小行动开始验证？</li>
            </ul>
            <p className="mt-3 text-[14px] leading-relaxed text-white/70">
              对于正在探索 OPC 的人，也可以围绕业务原型讨论后续路径。
            </p>
          </motion.div>
        </div>
        <div className="mt-8 max-w-3xl rounded-[24px] bg-[#f5f5f7] p-6 sm:p-8">
          <p className="text-[15px] leading-relaxed text-[#424245]">
            <b>赵周老师</b>讲授底层认知和方法，<b>杨辉老师</b>结合拆 AI 实践与业务咨询，帮助学员进一步探索实际应用。
          </p>
          <p className="mt-3 text-[15px] font-semibold leading-relaxed">
            最终目的不是多会几个工具，而是让你具备自己构建和改进 AI 协作方法的能力。
          </p>
        </div>
      </section>

      {/* 04 */}
      <section className="bg-[#f5f5f7] py-16 sm:py-20">
        <div className="max-w-6xl mx-auto px-4">
          <SectionHeading eyebrow="04" title="从课堂到真实工作，这次不止学两天" desc="RIA 认证 AI 知识架构师采用完整的学习路径：" />
          <div className="grid gap-4 md:grid-cols-3">
            {pathSteps.map((s, i) => (
              <motion.div key={s.n} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                className="rounded-[24px] bg-white p-6 sm:p-7">
                <div className="text-[40px] font-bold tracking-tight text-[#0071e3]">{s.n}</div>
                <div className="mt-1 text-[17px] font-bold">{s.t}</div>
                <p className="mt-3 text-[14px] leading-relaxed text-[#6e6e73]">{s.d}</p>
              </motion.div>
            ))}
          </div>
          <div className="mt-8 max-w-3xl rounded-[24px] bg-white p-6 sm:p-8 shadow-[0_12px_40px_rgba(0,0,0,.06)]">
            <p className="text-[16px] font-semibold leading-relaxed">
              100 天后，努力留下的不只是一份课堂作业，而是一项经过实际使用和修改的个人数字资产。
            </p>
            <p className="mt-3 text-[15px] leading-relaxed text-[#424245]">
              它可以是一套工作流程、一个知识库或 AI 助手，也可以是一份专业判断清单。围绕选定的任务，逐步留下可复用的指令、操作步骤、质量标准、人工介入的边界，以及真实使用记录和迭代前后的版本。通过路演，把自己的方法和实践经验分享出来。
            </p>
            <p className="mt-3 text-[15px] leading-relaxed text-[#424245]">
              更重要的是，下一次换了任务、换了岗位，你依然知道怎样借助 AI 解决新的问题，而不是只能等待别人提供答案。
            </p>
          </div>
        </div>
      </section>

      {/* 05 招募 */}
      <section id="enroll" className="max-w-6xl mx-auto px-4 py-16 sm:py-20">
        <SectionHeading eyebrow="05" title="课程招募" />
        <div className="grid gap-10 lg:grid-cols-[1fr_420px] items-start">
          <div className="rounded-[24px] border border-[#e8e8ed] p-6 sm:p-8">
            <dl className="space-y-3.5 text-[15px]">
              {enrollInfo.map(([k, v]) => (
                <div key={k} className="flex gap-4 border-b border-[#f0f0f2] pb-3.5 last:border-0 last:pb-0">
                  <dt className="shrink-0 w-[72px] text-[#86868b]">{k}</dt>
                  <dd className="font-medium">{v}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-7 text-[15px] leading-relaxed text-[#424245]">
              如果你已经在使用 AI，却依然有很多工作只能自己来；如果你想把多年积累的经验发挥出更大的价值；或者你希望真正掌握 AI 时代的学习、思考和解决问题的方法——欢迎了解这次广州班。
            </p>
          </div>
          <div className="rounded-[28px] bg-[#1d1d1f] text-white p-6 sm:p-8 text-center">
            <div className="text-[12px] tracking-[0.18em] uppercase font-semibold text-[#64d2ff]">报名咨询</div>
            <h3 className="mt-2 text-[24px] font-bold">微信 ikoning365</h3>
            <p className="mt-2 text-[13px] text-white/60">加微信备注「RIA 3.0」</p>
            <div className="mt-6">
              <button type="button" onClick={() => { try { navigator.clipboard?.writeText('ikoning365') } catch (e) {} }}
                className="inline-flex items-center justify-center rounded-full bg-[#0071e3] hover:bg-[#0077ed] text-white text-[15px] font-semibold px-6 py-3 transition-colors">
                复制微信号 📋
              </button>
            </div>
            <p className="mt-4 text-[12px] text-white/45">2027 年 1 月 9—10 日 · 广州 · 报满即止</p>
          </div>
        </div>
      </section>

      {/* 延伸阅读 */}
      <section className="bg-[#f5f5f7] py-14">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-[12px] tracking-[0.2em] uppercase font-semibold text-[#0071e3] mb-4">延伸阅读</div>
          <div className="grid gap-3 sm:grid-cols-2 max-w-3xl">
            {pastReads.map(t => (
              <a key={t} href={ARTICLE_URL} target="_blank" rel="noreferrer"
                className="rounded-2xl bg-white px-5 py-4 text-[14px] font-medium hover:text-[#0071e3] transition-colors">
                {t} →
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#1d1d1f] py-16 sm:py-20 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-[34px] sm:text-[46px] font-bold tracking-tight leading-tight text-white">
            用 100 天，打造自己的 AI 工作系统。
          </h2>
          <p className="mt-5 text-[15px] leading-relaxed text-white/60 max-w-xl mx-auto">
            2027 年 1 月 9—10 日广州开课。赵周老师主讲 + 拆 AI 工作坊实践资源 + 杨辉老师一对一业务咨询。
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <button type="button" onClick={() => { try { navigator.clipboard?.writeText('ikoning365') } catch (e) {} }}
              className="inline-flex items-center rounded-full bg-[#0071e3] hover:bg-[#0077ed] text-white text-[15px] font-semibold px-6 py-3 transition-colors">
              复制微信号 ikoning365 · 报名咨询 📋
            </button>
            <a href={ARTICLE_URL} target="_blank" rel="noreferrer"
              className="inline-flex items-center rounded-full bg-white/[.08] border border-white/[.15] text-white text-[14px] px-5 py-2.5 hover:bg-white/[.12] transition-colors">
              读公众号原文 ↗
            </a>
          </div>
          <p className="mt-6 text-[12px] text-white/40">报名后如需确认个人场景与准备事项，可微信联系 ikoning365。</p>
        </div>
      </section>

      <footer className="bg-[#1d1d1f] border-t border-white/10 px-4 py-7">
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-4 text-[12px] text-white/45">
          <span>小蛮腰 · 拆AI · RIA 认证 AI 知识架构师广州班</span>
          <a href="/workshops" className="text-[#64d2ff] hover:underline">返回拆工坊，查看全部工作坊 →</a>
        </div>
      </footer>
    </div>
  )
}
