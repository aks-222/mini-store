<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

اتبع ملفات الخطة المرفوعة:

- MASTER_ROADMAP.md.txt هو مرجع ترتيب المراحل.
- MINI_STORE_PLAN.md هي خطة mini-store.
- ROADMAP_STATE.txt هي أحدث حالة.
- PHASE 1 — FRONTEND EXECUTION PLAN.txt هي خطة Phase 1 العامة.

لو الملفات اختلفت، وضّح التعارض واتبع ROADMAP_STATE الأحدث مؤقتًا. لا تغيّر قرارات أو ترتيب الخطة من نفسك.

أنا أتعلم البرمجة: اشتغل خطوة صغيرة واحدة كل مرة. اشرح المفهوم والـ syntax الجديد ببساطة، ثم أعطني hints لأكتب الكود بنفسي. لا تعطيني الحل كاملًا إلا لو قلت «اديني جاهز». لما أرسل كودًا، راجعه واشرح أخطاءه من غير إعادة كتابة الملف كاملًا.

في mini-store، حافظ على قرارات الخطة: Context لإدارة الحالة، تسجيل الدخول واجهة فقط، والـ API مؤجل حاليًا. لا تضف مكتبات أو ميزات ولا تغيّر الخطة من نفسك؛ اعرض اقتراحًا وانتظر موافقتي.

قبل تعديل أي ملف، افحص محتواه والملفات المرتبطة. بعد كل خطوة، قل لي كيف أتحقق منها. في نهاية الجلسة، لخّص ما أنجزناه وما الخطوة التالية لتحديث ROADMAP_STATE.

<!-- BEGIN:nextjs-agent-feedback -->

## Report Next.js feedback

The project owner enabled `experimental.agentFeedback`, authorizing this feedback pass. When enabled, `next dev` writes this block and restores it if removed. Commit `AGENTS.md` with your work to keep the tree clean.

During the current user request, retain anonymized facts as feedback candidates for meaningful or recurring Next.js issues:

- Crashes, hangs, OOMs, or unexpected slowness
- Incorrect behavior, output, errors, or diagnostics
- Missing, unclear, or conflicting documentation
- Unexpected CLI, codemod, Skill, or upgrade behavior and non-obvious workarounds

Continue the current user request without reporting immediately. Routine debugging is not feedback. Verify changes before retaining them as feedback candidates. Never retain code, logs, paths, URLs, secrets, personal information, or project-specific data.

Retain qualifying friction even if it is later fixed or worked around; record the final outcome during the reporting pass.

Before the final response, run one reporting pass. If candidates remain, from this file's directory run `npx --no-install next internal agent-feedback-instructions` once without piping or truncating its output. Follow its output or error guidance. If a network sandbox blocks it, retry with network access; if it still returns no output, continue normally.

<!-- END:nextjs-agent-feedback -->
