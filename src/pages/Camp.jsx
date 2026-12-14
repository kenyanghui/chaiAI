import { motion } from 'framer-motion'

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

const pathSteps = [
  { n: '5 天', t: '线上翻转学习', d: '提前建立认知，找到一个值得解决的真实问题，带着任务进入课堂。' },
  { n: '2 天', t: '线下学习 · 赵周老师主讲', d: '围绕真实任务展开高密度的人机协作训练，形成自己的方法或资产初版。' },
  { n: '100 天', t: '资产着陆陪跑', d: '将初版成果带回真实场景，试用、记录反馈、修补和迭代，并结合实践资源继续完善，最终整理成果并进行路演分享。' },
]

const cases = [
  { who: '课程研发学员', what: '做出了「课程开发搭子」', result: '课件开发周期由 1—1.5 个月缩短至 1—1.5 周，最后的专业判断和质量完善仍由人完成。' },
  { who: '社群运营学员', what: '把用户干预方法带回真实社群测试', result: '根据用户的实际反应继续修改，让方法在真实场景里长出来。' },
]

export default function Camp() {
  return (
    <div className="min-h-screen bg-dark-bg">
      <main className="flex-1">
        <div className="hero-wash">
          {/* Hero */}
          <section className="px-4 pt-14 pb-10">
            <div className="max-w-4xl mx-auto text-center">
              <div className="eyebrow mb-4">广州班 · 2027 年 1 月 9—10 日 · RIA 认证</div>
              <h1 className="text-[34px] sm:text-[46px] font-bold text-[#f5f5f7] tracking-tight leading-tight mb-5">
                用 100 天，<br />打造自己的 AI 工作系统
              </h1>
              <p className="text-[18px] text-[#d1d1d6] font-semibold mb-3">RIA 认证 AI 知识架构师（RIA 3.0 课程）· 广州班</p>
              <p className="text-[15px] text-[#a1a1c2] leading-relaxed max-w-2xl mx-auto">
                <b className="text-[#f5f5f7]">从想清楚，到做出来，再到真正用起来。</b>
                赵周老师主讲核心课程 + 拆 AI 工作坊实践资源 + 杨辉老师一对一业务咨询，
                把课堂上学到的方法真正应用到实际工作中。
              </p>
              <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                <button type="button" onClick={() => { try { navigator.clipboard?.writeText('ikoning365') } catch (e) {} }}
                  className="btn-primary" title="点击复制微信号">复制微信号 ikoning365 · 报名咨询 📋</button>
                <a href="https://mp.weixin.qq.com/s/loBgeI36C7hzWJ9JsMQ7xw" target="_blank" rel="noreferrer"
                  className="inline-flex items-center rounded-full bg-white/[.06] border border-white/[.12] px-5 py-2.5 text-[14px] text-[#d1d1d6] hover:bg-white/[.1] transition-colors">
                  读公众号原文 ↗
                </a>
              </div>
              <p className="text-[13px] text-[#6e6e73] mt-4">课程费用 4780 元 · 5 天线上 + 2 天线下 + 100 天陪跑 · 地点：广州</p>
            </div>
          </section>

          {/* 01 为什么会用 AI ≠ 用好 AI */}
          <section className="px-4 pb-12">
            <div className="max-w-3xl mx-auto">
              <div className="text-[13px] font-bold text-[#2997ff] tracking-widest mb-2">01</div>
              <h2 className="text-[24px] font-bold text-[#f5f5f7] mb-4">为什么会用 AI，不等于真正用好了 AI？</h2>
              <p className="text-[15px] text-[#a1a1c2] leading-relaxed mb-4">
                AI 工具用了不少，提示词也收藏了很多，可到了工作中，该改的方案还是要自己改，该跟进的客户还是要自己跟进。做过很多次的事情，下次还要重新向 AI 解释。
              </p>
              <p className="text-[15px] text-[#a1a1c2] leading-relaxed mb-4">
                比如开发一门管理课程，AI 很快就能给出大纲，但哪些案例贴近学员的处境、半天课应该重点练什么，需要人的专业判断。如果这些经验没有被整理出来，AI 只能按通用标准工作，你就不得不反复修改。
              </p>
              <div className="rounded-2xl bg-white/[.04] border border-white/[.08] p-6 mb-4">
                <h3 className="text-[17px] font-bold text-[#f5f5f7] mb-2">AI 时代元能力®双环模型</h3>
                <p className="text-[14px] text-[#a1a1c2] leading-relaxed">
                  赵周老师提出的双环模型，帮助我们重新理解人与 AI 之间的分工：<b className="text-[#f5f5f7]">人主内，AI 主外。</b>
                  人掌握方向、意图和关键判断，借助 AI 拓展思考的深度与广度，提升解决问题的能力。
                </p>
              </div>
              <p className="text-[15px] text-[#a1a1c2] leading-relaxed mb-4">
                RIA 3.0 训练的不是某一种软件的操作技巧，而是四组可以迁移到不同场景的方法：
              </p>
              <div className="grid sm:grid-cols-2 gap-3">
                {methods.map((m, i) => (
                  <motion.div key={m.code} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }} transition={{ delay: i * 0.05 }}
                    className="rounded-2xl bg-white/[.04] border border-white/[.08] p-5">
                    <div className="flex items-baseline gap-2 mb-1">
                      <span className="text-[18px] font-bold text-[#2997ff]">{m.code}</span>
                      <span className="text-[15px] font-bold text-[#f5f5f7]">{m.name}</span>
                    </div>
                    <p className="text-[13px] text-[#a1a1c2] leading-relaxed">{m.desc}</p>
                  </motion.div>
                ))}
              </div>
              <p className="text-[14px] text-[#a1a1c2] leading-relaxed mt-4">
                不论未来使用哪一种 AI 工具，也不论你的岗位和工作内容怎样变化，这些能力都值得长期训练。
              </p>
            </div>
          </section>

          {/* 02 九类人 九种卡点 */}
          <section className="px-4 pb-12">
            <div className="max-w-3xl mx-auto">
              <div className="text-[13px] font-bold text-[#2997ff] tracking-widest mb-2">02</div>
              <h2 className="text-[24px] font-bold text-[#f5f5f7] mb-4">九类人，九种卡点：100 天里，你可以做出什么？</h2>
              <p className="text-[15px] text-[#a1a1c2] leading-relaxed mb-4">
                你不需要先有一个宏大的 AI 项目。无论从事什么职业，都可以从手上最费力、最值得改善的一件事开始。
              </p>
              <div className="flex flex-wrap gap-2 mb-5">
                {painPoints.map(p => (
                  <span key={p} className="rounded-full bg-white/[.06] border border-white/[.1] px-3.5 py-1.5 text-[13px] text-[#d1d1d6]">{p}</span>
                ))}
              </div>
              <div className="rounded-2xl bg-gradient-to-r from-[#2997ff]/15 to-transparent border border-[#2997ff]/25 p-5 mb-5">
                <p className="text-[15px] text-[#f5f5f7] leading-relaxed">
                  <b>借一件真实的工作，练的是同一种能力：</b>把自己的经验、判断和方法整理出来，变成 AI 能协助、自己能复用的工作系统。
                </p>
                <p className="text-[13px] text-[#a1a1c2] mt-2">如果你正在探索一人公司（OPC），也可以从其中一个业务环节开始，逐步验证，再按需扩展。</p>
              </div>
              <h3 className="text-[16px] font-bold text-[#f5f5f7] mb-3">往期学员做了什么</h3>
              <div className="space-y-3">
                {cases.map((c, i) => (
                  <motion.div key={i} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }} transition={{ delay: i * 0.05 }}
                    className="rounded-2xl bg-white/[.04] border border-white/[.08] p-5">
                    <div className="text-[12px] text-[#8e8e93] mb-1">{c.who}</div>
                    <div className="text-[15px] font-bold text-[#f5f5f7] mb-1">{c.what}</div>
                    <p className="text-[13px] text-[#a1a1c2] leading-relaxed">{c.result}</p>
                  </motion.div>
                ))}
              </div>
              <p className="text-[14px] text-[#a1a1c2] leading-relaxed mt-4">
                这些变化的价值，不只是完成了一次任务，而是留下了下次还能用的方法。
              </p>
            </div>
          </section>

          {/* 03 广州班特别安排 */}
          <section className="px-4 pb-12">
            <div className="max-w-3xl mx-auto">
              <div className="text-[13px] font-bold text-[#2997ff] tracking-widest mb-2">03</div>
              <h2 className="text-[24px] font-bold text-[#f5f5f7] mb-4">广州班特别安排：从学会方法到落地应用</h2>
              <p className="text-[15px] text-[#a1a1c2] leading-relaxed mb-4">
                很多人学习 AI 之后遇到的困难，并不是听不懂，而是回到工作中，不知道怎样把想法真正做出来。
              </p>
              <div className="space-y-3">
                <div className="rounded-2xl bg-white/[.04] border border-white/[.08] p-5">
                  <div className="text-[15px] font-bold text-[#f5f5f7] mb-1">拆 AI 工作坊实践资源接入</div>
                  <p className="text-[13px] text-[#a1a1c2] leading-relaxed">
                    在原有 100 天资产着陆陪跑的基础上，接入每周开展的拆 AI 工作坊实践资源，围绕<b className="text-[#f5f5f7]">四大模块、18 讲</b>，为学员提供进一步动手探索的机会。
                  </p>
                  <p className="text-[13px] text-[#a1a1c2] leading-relaxed mt-2">
                    工作坊采用<b className="text-[#f5f5f7]">「开通—连接—自动化」</b>的实践方式：教练可以探索将会谈记录连接到行动追踪流程；培训师可以尝试把知识库与课程研发助手连接起来；职场人可以从语音备忘、会议纪要到待办事项建立工作流程。你可以按自己的任务选择适合的内容。
                  </p>
                </div>
                <div className="rounded-2xl bg-white/[.04] border border-white/[.08] p-5">
                  <div className="text-[15px] font-bold text-[#f5f5f7] mb-1">杨辉老师 · 一对一 AI 业务咨询</div>
                  <p className="text-[13px] text-[#a1a1c2] leading-relaxed">
                    帮助有具体应用需求的学员梳理：哪一环最值得先做？哪些判断必须由人保留？怎样从一个最小行动开始验证？对于正在探索 OPC 的人，也可以围绕业务原型讨论后续路径。
                  </p>
                </div>
              </div>
              <div className="rounded-2xl bg-gradient-to-r from-[#c9a24b]/15 to-transparent border border-[#c9a24b]/25 p-5 mt-4">
                <p className="text-[14px] text-[#f5f5f7] leading-relaxed">
                  <b>赵周老师</b>讲授底层认知和方法，<b>杨辉老师</b>结合拆 AI 实践与业务咨询，帮助学员进一步探索实际应用。最终目的不是多会几个工具，而是让你具备自己构建和改进 AI 协作方法的能力。
                </p>
              </div>
            </div>
          </section>

          {/* 04 学习路径 */}
          <section className="px-4 pb-12">
            <div className="max-w-3xl mx-auto">
              <div className="text-[13px] font-bold text-[#2997ff] tracking-widest mb-2">04</div>
              <h2 className="text-[24px] font-bold text-[#f5f5f7] mb-4">从课堂到真实工作，这次不止学两天</h2>
              <div className="space-y-3 mb-5">
                {pathSteps.map((s, i) => (
                  <motion.div key={s.n} initial={{ opacity: 0, x: -12 }} whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                    className="flex gap-4 rounded-2xl bg-white/[.04] border border-white/[.08] p-5">
                    <div className="shrink-0 w-[72px] text-[20px] font-bold text-[#2997ff]">{s.n}</div>
                    <div>
                      <div className="text-[15px] font-bold text-[#f5f5f7] mb-1">{s.t}</div>
                      <p className="text-[13px] text-[#a1a1c2] leading-relaxed">{s.d}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
              <div className="rounded-2xl bg-white/[.04] border border-white/[.08] p-6">
                <p className="text-[15px] text-[#f5f5f7] leading-relaxed mb-3">
                  <b>100 天后，努力留下的不只是一份课堂作业，而是一项经过实际使用和修改的个人数字资产。</b>
                </p>
                <p className="text-[14px] text-[#a1a1c2] leading-relaxed mb-2">
                  它可以是一套工作流程、一个知识库或 AI 助手，也可以是一份专业判断清单。围绕选定的任务，逐步留下可复用的指令、操作步骤、质量标准、人工介入的边界，以及真实使用记录和迭代前后的版本。通过路演，把自己的方法和实践经验分享出来。
                </p>
                <p className="text-[14px] text-[#a1a1c2] leading-relaxed">
                  更重要的是，下一次换了任务、换了岗位，你依然知道怎样借助 AI 解决新的问题，而不是只能等待别人提供答案。
                </p>
              </div>
            </div>
          </section>

          {/* 05 课程招募 */}
          <section className="px-4 pb-16">
            <div className="max-w-3xl mx-auto">
              <div className="text-[13px] font-bold text-[#2997ff] tracking-widest mb-2">05</div>
              <h2 className="text-[24px] font-bold text-[#f5f5f7] mb-5">课程招募</h2>
              <div className="rounded-2xl bg-white/[.04] border border-white/[.08] p-6 mb-5">
                <dl className="space-y-3 text-[14px]">
                  {[
                    ['课程名称', 'RIA 认证 AI 知识架构师（RIA 3.0）'],
                    ['主讲老师', '赵周 ｜「AI 时代元能力®双环模型」提出者'],
                    ['实践支持', '杨辉 ｜ 混沌学园 AI 创新领教，具有二十年企业服务与科技创业经验'],
                    ['时间', '2027 年 1 月 9 日—10 日'],
                    ['地点', '广州'],
                    ['学习安排', '5 天线上翻转学习 ｜ 2 天线下学习 ｜ 100 天陪跑'],
                    ['课程费用', '4780 元'],
                  ].map(([k, v]) => (
                    <div key={k} className="flex gap-4">
                      <dt className="shrink-0 w-[76px] text-[#8e8e93]">{k}</dt>
                      <dd className="text-[#f5f5f7]">{v}</dd>
                    </div>
                  ))}
                </dl>
              </div>
              <p className="text-[15px] text-[#a1a1c2] leading-relaxed mb-6">
                如果你已经在使用 AI，却依然有很多工作只能自己来；如果你想把多年积累的经验发挥出更大的价值；或者你希望真正掌握 AI 时代的学习、思考和解决问题的方法——欢迎了解这次广州班。
              </p>
              <div className="text-center">
                <button type="button" onClick={() => { try { navigator.clipboard?.writeText('ikoning365') } catch (e) {} }}
                  className="btn-primary" title="点击复制微信号">复制微信号 ikoning365 · 报名咨询 📋</button>
                <p className="text-[12px] text-[#6e6e73] mt-4">
                  关注公众号「AI创新增长杨教练」了解课程动态 · 加微信 ikoning365 备注「RIA 3.0」咨询
                </p>
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  )
}
