# Quiz Sekolah — maintenance handoff

Static HTML/CSS/JavaScript hosted on GitHub Pages. The working repository is D:\github\Quiz_Sekolah. No build step is required. See [PAPERS.md](PAPERS.md) for converting new PDFs and [SUPABASE.md](SUPABASE.md) for database behavior.

## Entry points

- index.html — grade cards, login, XP, progress and link to admin.html.
- family.js — shared student session, score saving, cloud writing, feedback and visitor heartbeat. Load supabase.min.js before it.
- levels.js — Darjah 3/5 local per-question progress and first-attempt marking. Supabase stores best section scores.
- penulisan.js — Darjah 5 typed and paper essays. Bahagian G has split hold-to-reveal examples for all eight topics. BM_Darjah5_Karangan2.html adds eight more topics, the first four with examples. Topic order is persistent because E/F/G and Karangan2 task IDs use the index.
- kuiz_karangan.js — earlier Siri 5/6 essay activities.
- paper.js / paper.css — reusable interactive PDF reader for both Tahun 3 papers. No PDF parser on the client.
- admin.html / admin.js / admin.css — private access-key dashboard with activity counters, nickname scores, writing versions and teacher feedback.

Students use a case-insensitive nickname and six-digit PIN. Guest progress is device-local. Signed-in typed responses are saved as cloud drafts and submitted snapshots. Students get a feedback panel in the relevant writing exercise. Teacher marks are displayed separately from quiz best scores.

## Verification

Use a local static HTTP server or the existing file:// workflow for basic preview. Verify full logged-out and logged-in paths, a simulated tablet viewport, draft restore after new login, wrong answers, manual marks and final score. Test admin permissions against the live RPC without exposing a key or logging student records. Browser simulations can use intercepted API responses. Do not insert fake accounts into production for routine tests.

Keep secret access keys outside this repository. The public Supabase publishable key in the JS client is intended for browser use. Admin access is independent of student credentials. Use Git status to check changes and publish through the user's usual workflow.

XP ranks (family.js) retain Wood 0, Iron 50, Gold 150 and Emerald 300, with Sapphire 450, Ruby 600, Diamond 800 and Champion 1000. Gemstone CSS is in index.html. Homepage rank colours and animations are in rank-theme.css, selected by family.js using body[data-rank].

