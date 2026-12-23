// Edge Function "ai": xác thực -> kiểm tra cấu hình/giới hạn -> dựng ngữ cảnh truyện -> gọi Claude -> ghi nhật ký.
// Hỗ trợ 2 nhà cung cấp: anthropic (Claude) và gemini (Google). API key chỉ nằm trong secret của máy chủ
// (ANTHROPIC_API_KEY / GEMINI_API_KEY), không bao giờ trả về trình duyệt.
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.45.4'

const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
}
const json = (status: number, body: unknown) =>
  new Response(JSON.stringify(body), { status, headers: { ...CORS, 'Content-Type': 'application/json' } })

class HttpErr extends Error {
  constructor(public status: number, public code: string, message: string, public detail?: string) { super(message) }
}

const FEATURES = ['idea', 'plot', 'character', 'world', 'chapter', 'continue', 'edit', 'dialogue', 'consistency', 'summary']
const JSON_FEATURES = new Set(['idea', 'world'])
const cut = (s: unknown, n: number) => String(s ?? '').slice(0, n)
const tail = (s: unknown, n: number) => { const t = String(s ?? ''); return t.length > n ? t.slice(-n) : t }
const htmlToText = (h: string) => h.replace(/<\/(p|div|li|h2|h3|blockquote)>|<br\s*\/?>/gi, '\n').replace(/<[^>]+>/g, '')
  .replace(/&nbsp;/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&amp;/g, '&').trim()

const SYSTEM = `Bạn là trợ lý sáng tác truyện tiếng Việt của nền tảng VietTruyen AI.
Nguyên tắc bắt buộc:
- Viết tiếng Việt tự nhiên, giàu hình ảnh, đúng thể loại và phong cách tác phẩm.
- Giữ nhất quán tuyệt đối với nhân vật, thế giới, cốt truyện và các chương trước; không tự bịa chi tiết mâu thuẫn.
- Không lặp lại nguyên văn nội dung đã có; không kể lại tình tiết đã xảy ra trừ khi cần thiết.
- Khi chỉnh sửa văn bản của tác giả, giữ nguyên ý nghĩa, sự kiện và tên riêng.
- Không tạo nội dung tình dục liên quan đến trẻ vị thành niên.
- Chỉ trả về đúng nội dung được yêu cầu: không lời dẫn, không giải thích. Không dùng markdown trừ khi nhiệm vụ yêu cầu danh sách.`

function formInfo(p: any) {
  const rows = [['Tên truyện', p.title], ['Ý tưởng', p.idea], ['Thể loại', p.genre], ['Phong cách', p.style], ['Bối cảnh', p.setting],
    ['Xung đột', p.conflict], ['Nhân vật chính', p.main], ['Nhân vật phụ', p.supporting]]
  return rows.filter(([, v]) => v).map(([k, v]) => `- ${k}: ${cut(v, 800)}`).join('\n')
}

function task(feature: string, mode: string, p: any): string {
  const ins = p.instruction ? `\nYêu cầu thêm của tác giả: ${cut(p.instruction, 1000)}` : ''
  switch (feature) {
    case 'idea':
      return `Đề xuất 3 ý tưởng truyện độc đáo${p.genre ? ` thuộc thể loại ${cut(p.genre, 60)}` : ''}${p.hint ? `, dựa trên gợi ý: ${cut(p.hint, 500)}` : ''}.${ins}
Chỉ trả về JSON hợp lệ: {"ideas":[{"title":"...","summary":"2-3 câu"}]}`
    case 'plot':
      if (mode === 'next_events')
        return `Gợi ý 3 hướng phát triển tình tiết tiếp theo cho chương hiện tại, mỗi hướng 2-3 câu, nhất quán với cốt truyện và các chương trước. Đánh số 1-3.${ins}`
      return `Lập bản phác thảo cốt truyện gồm ${Math.min(Math.max(Number(p.chapters) || 10, 1), 50)} chương. Mỗi chương một dòng dạng "Chương N: tên – sự kiện chính (1-2 câu)". Có mở đầu, phát triển, cao trào và kết thúc rõ ràng.\n# Thông tin tác giả cung cấp\n${formInfo(p)}${ins}`
    case 'character':
      if (mode === 'develop')
        return `Dựa trên nội dung chương, đề xuất hướng phát triển nhân vật${p.characterName ? ` ${cut(p.characterName, 100)}` : ' chính'}: động cơ, mâu thuẫn nội tâm, thay đổi tính cách và tình huống để thể hiện. Trình bày bằng các gạch đầu dòng ngắn.${ins}`
      return `Tạo hồ sơ một nhân vật${p.hint ? ` dựa trên gợi ý: ${cut(p.hint, 600)}` : ''}, phù hợp với tác phẩm (nếu có).${ins}
Chỉ trả về JSON hợp lệ: {"name":"","gender":"male|female|other","age":0,"appearance":"","personality":"","abilities":"","strengths":"","weaknesses":"","biography":""}`
    case 'world':
      return `Phát triển một thế giới giả tưởng${p.name ? ` tên "${cut(p.name, 100)}"` : ''}${p.description ? `. Mô tả hiện có: ${cut(p.description, 800)}` : ''}${p.hint ? `. Gợi ý: ${cut(p.hint, 500)}` : ''}.${ins}
Chỉ trả về JSON hợp lệ: {"magic_system":"","world_rules":"","races":["..."],"civilizations":["..."]}`
    case 'chapter':
      return `Viết trọn vẹn một chương truyện khoảng 800-1200 từ${p.chapterTitle ? ` có tên "${cut(p.chapterTitle, 200)}"` : ''}. Mục tiêu của chương: ${p.instruction ? cut(p.instruction, 1000) : 'bám theo bản phác thảo và các chương trước'}. Ngắt đoạn bằng dòng trống. Không ghi tên chương ở đầu bài.`
    case 'continue':
      return mode === 'scene'
        ? `Viết đoạn mô tả bối cảnh khoảng 150-250 từ, giàu giác quan, phù hợp mạch truyện hiện tại.${ins}`
        : `Viết tiếp khoảng 300-500 từ nối liền ngay sau phần cuối chương, giữ nguyên giọng văn. Không lặp lại phần đã có.${ins}`
    case 'edit': {
      const m: Record<string, string> = {
        rewrite: 'Viết lại đoạn văn sau cho hay hơn, giữ nguyên ý nghĩa, sự kiện và tên riêng.',
        expand: 'Mở rộng đoạn văn sau (dài khoảng 1,5-2 lần) bằng chi tiết giác quan và cảm xúc, không thêm sự kiện mới làm đổi cốt truyện.',
        shorten: 'Rút gọn đoạn văn sau còn khoảng một nửa, giữ ý chính và giọng văn.',
        grammar: 'Sửa lỗi chính tả, ngữ pháp, dấu câu trong đoạn văn sau. Chỉ sửa lỗi, giữ nguyên văn phong và cách dùng từ.',
        dialogue_polish: 'Cải thiện các lời thoại trong đoạn sau cho tự nhiên và đúng tính cách từng nhân vật; giữ nguyên nội dung và sự kiện.',
      }
      if (!m[mode]) throw new HttpErr(400, 'bad_mode', 'Chế độ chỉnh sửa không hợp lệ.')
      return m[mode] + ins + '\nChỉ trả về đoạn văn kết quả.'
    }
    case 'dialogue':
      return `Viết một đoạn hội thoại khoảng 200-350 từ giữa các nhân vật phù hợp tình huống hiện tại, kèm hành động hoặc biểu cảm ngắn.${ins}`
    case 'consistency':
      return `Phân tích tính nhất quán của chương so với nhân vật, thế giới, cốt truyện và các chương trước. Liệt kê bằng gạch đầu dòng các điểm mâu thuẫn hoặc rủi ro kèm gợi ý sửa. Nếu không phát hiện vấn đề, nói rõ.${ins}`
    case 'summary':
      return `Tóm tắt chương trong 120-200 từ: sự kiện quan trọng, thay đổi của nhân vật và chi tiết cần nhớ cho các chương sau.`
  }
  throw new HttpErr(400, 'bad_feature', 'Chức năng AI không hợp lệ.')
}

async function storyContext(db: any, storyId: string, chapterId?: string): Promise<string> {
  const s = await db.from('stories').select('title,summary,writing_style,setting,conflict,plot_outline,world_id,planned_chapters,story_categories(name)').eq('id', storyId).maybeSingle()
  if (s.error) throw new HttpErr(500, 'db', 'Không đọc được dữ liệu truyện.')
  if (!s.data) throw new HttpErr(404, 'not_found', 'Không tìm thấy truyện hoặc bạn không có quyền truy cập.')
  const st = s.data
  const cat = Array.isArray(st.story_categories) ? st.story_categories[0]?.name : st.story_categories?.name
  const out: string[] = [`# Tác phẩm\nTên: ${st.title}\nThể loại: ${cat ?? 'chưa chọn'}\nPhong cách: ${st.writing_style ?? 'tự do'}\nMô tả: ${cut(st.summary, 800)}\nBối cảnh: ${cut(st.setting, 800)}\nXung đột: ${cut(st.conflict, 800)}\nPhác thảo cốt truyện: ${cut(st.plot_outline, 3000)}`]

  const [ch, cs, w] = await Promise.all([
    db.from('story_chapters').select('id,chapter_no,title,summary').eq('story_id', storyId).order('chapter_no').limit(60),
    db.from('characters').select('name,role,personality,abilities,biography').eq('story_id', storyId).limit(12),
    st.world_id ? db.from('fictional_worlds').select('name,description,magic_system,world_rules,races').eq('id', st.world_id).maybeSingle() : Promise.resolve({ data: null }),
  ])
  if (cs.data?.length)
    out.push('# Nhân vật\n' + cs.data.map((c: any) => `- ${c.name} (${c.role}): tính cách ${cut(c.personality, 200)}; năng lực ${cut(c.abilities, 200)}; tiểu sử ${cut(c.biography, 300)}`).join('\n'))
  if (w.data)
    out.push(`# Thế giới\n${w.data.name}: ${cut(w.data.description, 500)}\nPhép thuật: ${cut(w.data.magic_system, 500)}\nQuy luật: ${cut(w.data.world_rules, 500)}\nChủng tộc: ${(w.data.races ?? []).join(', ')}`)

  const chapters = ch.data ?? []
  const idx = chapterId ? chapters.findIndex((c: any) => c.id === chapterId) : chapters.length
  const before = idx >= 0 ? chapters.slice(0, idx) : chapters
  if (before.length)
    out.push('# Tóm tắt các chương trước\n' + before.map((c: any) => `- Chương ${c.chapter_no} (${c.title}): ${c.summary ? cut(c.summary, 500) : '(chưa có tóm tắt)'}`).join('\n'))
  const prev = before[before.length - 1]
  if (prev) {
    const pc = await db.from('story_chapters').select('content').eq('id', prev.id).maybeSingle()
    const t = tail(htmlToText(pc.data?.content ?? ''), 1500)
    if (t) out.push(`# Đoạn cuối chương trước\n${t}`)
  }
  return out.join('\n\n')
}

function parseJson(text: string) {
  const t = text.replace(/```json|```/g, '')
  const a = t.indexOf('{'), b = t.lastIndexOf('}')
  if (a < 0 || b < a) throw new Error('no json')
  return JSON.parse(t.slice(a, b + 1))
}


const PROVIDERS = ['anthropic', 'gemini']
const keyName = (p: string) => (p === 'gemini' ? 'GEMINI_API_KEY' : 'ANTHROPIC_API_KEY')
type ModelOut = { text: string; tin?: number; tout?: number }

// Gọi mô hình của nhà cung cấp đã cấu hình. Lỗi được chuyển thành HttpErr (message tiếng Việt, detail kỹ thuật để ghi nhật ký).
async function callModel(provider: string, model: string, system: string, user: string, maxTokens: number, timeoutMs: number): Promise<ModelOut> {
  const key = Deno.env.get(keyName(provider))
  if (!key) throw new HttpErr(500, 'not_configured', `Máy chủ chưa cấu hình ${keyName(provider)}.`)
  const signal = AbortSignal.timeout(timeoutMs)
  const net = (e: any): never => { throw new HttpErr(502, 'upstream', e?.name === 'TimeoutError' ? 'AI phản hồi quá lâu. Hãy thử lại.' : 'Không kết nối được dịch vụ AI.', 'network') }

  if (provider === 'gemini') {
    const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`, {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'x-goog-api-key': key },
      // Cộng thêm hạn mức token vì các mô hình Gemini mới có thể dùng token cho bước "suy nghĩ"
      body: JSON.stringify({ systemInstruction: { parts: [{ text: system }] }, contents: [{ role: 'user', parts: [{ text: user }] }], generationConfig: { maxOutputTokens: maxTokens + 2048 } }),
      signal,
    }).catch(net)
    const j = await r.json().catch(() => null)
    if (!r.ok || !j) {
      const detail = `HTTP ${r.status} ${cut(j?.error?.status, 60)}`
      throw new HttpErr(502, 'upstream', r.status === 429 ? 'AI đang quá tải hoặc đã hết hạn mức miễn phí. Hãy thử lại sau.' : 'Dịch vụ AI đang gặp lỗi. Hãy kiểm tra tên mô hình và API key.', detail)
    }
    const text = (j.candidates?.[0]?.content?.parts ?? []).map((p: any) => p.text ?? '').join('').trim()
    if (!text) throw new HttpErr(502, 'upstream', 'AI không trả về nội dung (có thể bị bộ lọc an toàn chặn). Hãy chỉnh yêu cầu rồi thử lại.', `empty ${cut(j.promptFeedback?.blockReason ?? j.candidates?.[0]?.finishReason, 40)}`)
    return { text, tin: j.usageMetadata?.promptTokenCount, tout: j.usageMetadata?.candidatesTokenCount }
  }

  const r = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: { 'content-type': 'application/json', 'x-api-key': key, 'anthropic-version': '2023-06-01' },
    body: JSON.stringify({ model, max_tokens: maxTokens, system, messages: [{ role: 'user', content: user }] }),
    signal,
  }).catch(net)
  const j = await r.json().catch(() => null)
  if (!r.ok || !j) throw new HttpErr(502, 'upstream', 'Dịch vụ AI đang gặp lỗi. Hãy kiểm tra tên mô hình và API key.', `HTTP ${r.status} ${cut(j?.error?.type, 60)}`)
  const text = (j.content ?? []).filter((c: any) => c.type === 'text').map((c: any) => c.text).join('').trim()
  if (!text) throw new HttpErr(502, 'upstream', 'AI không trả về nội dung. Hãy thử lại.', 'empty response')
  return { text, tin: j.usage?.input_tokens, tout: j.usage?.output_tokens }
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: CORS })
  if (req.method !== 'POST') return json(405, { error: 'method', message: 'Phương thức không được hỗ trợ.' })

  const started = Date.now()
  let uid: string | null = null, feature = 'unknown', provider = 'anthropic', model = ''
  const svc = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!)
  const log = (status: string, extra: Record<string, unknown> = {}) =>
    svc.from('ai_usage_logs').insert({ user_id: uid, feature, provider, model, status, latency_ms: Date.now() - started, ...extra }).then(() => {})

  try {
    const auth = req.headers.get('Authorization')
    if (!auth) throw new HttpErr(401, 'unauthorized', 'Bạn cần đăng nhập để dùng AI.')
    const db = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_ANON_KEY')!, { global: { headers: { Authorization: auth } } })
    const { data: u } = await db.auth.getUser()
    if (!u.user) throw new HttpErr(401, 'unauthorized', 'Phiên đăng nhập không hợp lệ. Hãy đăng nhập lại.')
    uid = u.user.id

    let body: any
    try { body = await req.json() } catch { throw new HttpErr(400, 'bad_json', 'Yêu cầu không hợp lệ.') }
    feature = String(body.feature ?? '')
    if (feature === 'ping') { // chỉ quản trị viên: kiểm tra kết nối tới nhà cung cấp AI đang cấu hình
      const adm = await svc.from('user_roles').select('role').eq('user_id', uid).eq('role', 'admin').maybeSingle()
      if (!adm.data) throw new HttpErr(403, 'forbidden', 'Chỉ quản trị viên mới kiểm tra được kết nối AI.')
      const c = (await svc.from('ai_settings').select('provider,model').eq('id', 1).maybeSingle()).data
      provider = c?.provider ?? 'anthropic'; model = c?.model ?? ''
      if (!PROVIDERS.includes(provider) || !model || model === 'unset') throw new HttpErr(500, 'not_configured', 'Chưa chọn nhà cung cấp hoặc mô hình AI.')
      await callModel(provider, model, 'Reply with the single word: ok', 'ping', 16, 30000)
      await log('success')
      return json(200, { text: 'ok', latency_ms: Date.now() - started, model, provider })
    }
    if (!FEATURES.includes(feature)) throw new HttpErr(400, 'bad_feature', 'Chức năng AI không hợp lệ.')
    const mode = String(body.mode ?? '')
    const text = cut(body.text, 20000)
    if (['edit', 'summary', 'consistency'].includes(feature) && !text.trim()) throw new HttpErr(400, 'no_text', 'Chưa có nội dung văn bản để xử lý.')
    if ((feature === 'plot' && mode === 'next_events') && !body.storyId) throw new HttpErr(400, 'no_story', 'Thiếu thông tin truyện.')
    if (feature === 'summary' && !body.chapterId) throw new HttpErr(400, 'no_chapter', 'Thiếu thông tin chương.')

    const prof = await svc.from('profiles').select('status').eq('id', uid).maybeSingle()
    if (prof.data?.status === 'locked') throw new HttpErr(403, 'locked', 'Tài khoản của bạn đã bị khóa.')

    const cfg = (await svc.from('ai_settings').select('*').eq('id', 1).maybeSingle()).data
    if (!cfg) throw new HttpErr(500, 'not_configured', 'Hệ thống AI chưa được cấu hình (thiếu bản ghi ai_settings).')
    provider = cfg.provider; model = cfg.model
    if (!PROVIDERS.includes(cfg.provider) || !cfg.model || cfg.model === 'unset') throw new HttpErr(500, 'not_configured', 'Quản trị viên chưa chọn nhà cung cấp hoặc mô hình AI.')
    if (cfg.features_enabled?.[feature] === false) throw new HttpErr(403, 'feature_off', 'Chức năng AI này đang tắt.')

    // Giới hạn theo ngày (tính theo giờ Việt Nam, UTC+7)
    const DAY = 86400000, OFFSET = 7 * 3600000
    const dayStart = new Date(Math.floor((Date.now() + OFFSET) / DAY) * DAY - OFFSET).toISOString()
    const used = await svc.from('ai_usage_logs').select('id', { count: 'exact', head: true }).eq('user_id', uid).eq('status', 'success').gte('created_at', dayStart)
    const limit: number = cfg.daily_limit_per_user
    if ((used.count ?? 0) >= limit) {
      await log('rate_limited')
      const ex = await svc.from('notifications').select('id', { count: 'exact', head: true }).eq('user_id', uid).eq('category', 'ai').gte('created_at', dayStart)
      if (!ex.error && (ex.count ?? 0) === 0)
        await svc.rpc('notify', { p_user: uid, p_category: 'ai', p_title: 'Bạn đã dùng hết lượt AI hôm nay', p_body: `Giới hạn ${limit} lượt/ngày đã đạt. Lượt AI sẽ được làm mới vào ngày mai.`, p_link: null })
      throw new HttpErr(429, 'rate_limited', `Bạn đã dùng hết ${limit} lượt AI hôm nay. Hãy quay lại vào ngày mai.`)
    }

    const ctx = body.storyId ? await storyContext(db, String(body.storyId), body.chapterId ? String(body.chapterId) : undefined) : ''
    const userMsg = [ctx, body.chapterText ? `# Nội dung chương hiện tại (phần cuối)\n${tail(body.chapterText, 6000)}` : '',
      ['edit', 'summary', 'consistency'].includes(feature) ? `# Văn bản cần xử lý\n${text}` : '', `# Nhiệm vụ\n${task(feature, mode, body)}`].filter(Boolean).join('\n\n')

    const maxTokens = feature === 'chapter' ? 3500 : feature === 'edit' || feature === 'plot' ? 2200 : 1500
    const m = await callModel(provider, model, SYSTEM, userMsg, maxTokens, 90000)
    const out = m.text

    let data: unknown
    if (JSON_FEATURES.has(feature) || (feature === 'character' && mode !== 'develop')) {
      try { data = parseJson(out) } catch {
        throw new HttpErr(502, 'bad_format', 'AI trả về sai định dạng. Hãy thử lại.', 'invalid json')
      }
    }
    if (feature === 'summary') {
      const up = await db.from('story_chapters').update({ summary: out }).eq('id', String(body.chapterId))
      if (up.error) throw new HttpErr(500, 'db', 'Không lưu được tóm tắt chương.')
    }

    await log('success', { tokens_in: m.tin, tokens_out: m.tout })
    svc.from('ai_generation_history').insert({ user_id: uid, story_id: body.storyId ?? null, feature, prompt: cut(body.instruction || text || mode || feature, 2000), output: out }).then(() => {})
    return json(200, { text: out, data, remaining: Math.max(0, limit - (used.count ?? 0) - 1), limit })
  } catch (e) {
    if (e instanceof HttpErr) {
      if (uid && e.code !== 'rate_limited' && e.status >= 500) await log('error', { error_message: cut(e.detail ?? e.message, 200) })
      return json(e.status, { error: e.code, message: e.message })
    }
    console.error(e)
    if (uid) await log('error', { error_message: 'internal' })
    return json(500, { error: 'internal', message: 'Đã có lỗi hệ thống. Vui lòng thử lại.' })
  }
})
