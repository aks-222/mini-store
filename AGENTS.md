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
