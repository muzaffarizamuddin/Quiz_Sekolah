# Supabase backend

Project ref: plslktovgslwtwowhzhy. Region: Singapore. GitHub Pages uses supabase.min.js with the publishable key in family.js and admin.js. No service role key or admin access key belongs in the repository.

## Live schema

The current nickname/PIN backend is in quiz_private, a schema with no public client grants. Tables have RLS enabled. Security-definer RPC functions in public use an empty search_path and qualify private tables. Anon can execute the RPCs, but sensitive operations check their own credentials. Revoke PUBLIC execute when creating new functions. Do not expose quiz_private directly through the Data API.

| Table | Purpose |
|---|---|
| quiz_private.players | nick (PK), bcrypt verifier, failed attempts, blocked until, SHA-256 session ticket digest, expiry, scores JSONB (exercise ID → best percentage or null for completion). |
| quiz_private.writing | nick + task primary key, draft JSONB, submitted JSONB, revision bigint. |
| quiz_private.admin_keys | Private admin credential records with bcrypt verifier (legacy digest retained as row identifier). |
| quiz_private.activity | day (Malaysia timezone), random browser UUID, optional authenticated nick, last seen. One row per browser/day. |
| quiz_private.feedback | nick + task, reviewed_revision, corrected text, notes, optional mark 0–100, reviewed_at. Original writing is preserved. |

Earlier public.quiz_profiles, quiz_attempts and quiz_progress are the legacy parent-email experiment. The current UI does not use them. Preserve them unless the owner explicitly requests cleanup.

## RPC contracts

- quiz_student(op text, nickname text, pin text, token text, task text, mark int). Optional arguments default to null. join/login validate nickname and six-digit PIN, return token on success. Five failed attempts trigger a 15-minute lockout. One session ticket per student, valid 12 hours. load returns name and scores. logout invalidates ticket. save checks the task whitelist and stores the greatest score; mark null records completion. XP is derived client-side from best scores.
- quiz_writing(token text, task text, op text, payload jsonb, expected bigint). load returns draft, submitted, revision (0 if missing). save updates draft. submit updates draft and submitted. Writes require the expected revision, reject stale updates with conflict, and cap payload at 65,536 bytes. Authentication uses the student's current ticket digest and expiry. family.js debounces and serializes saves, restores drafts and reports failure.
- quiz_visit(visitor uuid, token text default null). Upserts one row per browser per Malaysia calendar day, with last-seen timestamp; nick is resolved server-side from a valid ticket. family.js calls this every two minutes while visible. Guests use a random browser UUID, no email or IP fields. Counts are approximate unique browsers, not unique humans; historical visitor traffic before installation is unavailable.
- quiz_admin(access_key text, op text, student text, exercise text, revision bigint, corrected text, notes text, mark int). Other arguments default to null. Checks the submitted admin password against the bcrypt verifier in quiz_private.admin_keys. overview returns counts and nicknames with best scores and last seen. list returns task metadata for one student. read returns draft, submitted, revision and feedback. review upserts feedback only when the reviewed revision still matches, leaving writing and best quiz scores intact.
- quiz_feedback(token text, exercise text). Returns feedback for the authenticated student's own task.

The admin password is stored as a bcrypt verifier in the private database. The admin page keeps the entered password in JS memory until locked or reloaded. Never log it, include it in code, or save it in browser storage. To rotate the password, generate a new bcrypt verifier in a private environment and update the existing admin_keys.verifier through the SQL Editor. Test with the new password and confirm the previous credential is rejected.

## Inspect live SQL before changing it

Use Supabase Dashboard > SQL Editor. The following read-only queries give the exact deployed definitions.

~~~sql
select pg_get_functiondef(p.oid)
from pg_proc p join pg_namespace n on n.oid=p.pronamespace
where n.nspname='public'
and p.proname in ('quiz_student','quiz_writing','quiz_visit','quiz_admin','quiz_feedback');

select table_name,column_name,data_type
from information_schema.columns
where table_schema='quiz_private'
order by table_name,ordinal_position;
~~~

To register a new paper ID, modify the task validator regex in BOTH quiz_student and quiz_writing with CREATE OR REPLACE FUNCTION, preserving the function parameters, authentication, revision checks, search_path and grants. Existing writing IDs include BM_Darjah5_E_1 through _8, BM_Karangan_Siri5/6 followed by underscore and item index, BM_Tahun3_2023 and BM_SJK_Tahun3_2023. Score IDs also include BM_Darjah3_Latihan_1 through _8, BM_Darjah3_Ujian, BM_Darjah5_Latihan_1 through _3 and BM_Darjah5_F_1 through _3, plus the existing Darjah 4 quiz filenames. Use pg_get_functiondef before editing, and compare the actual whitelist rather than guessing.

Example narrow extension for a new named paper, after verifying the existing token exists exactly once in the relevant validator:

~~~sql
do $migration$
declare src text;
begin
 src:=pg_get_functiondef('public.quiz_student(text,text,text,text,text,int)'::regprocedure);
 if position('|BM_Tahun3_2023|' in src)=0 then raise exception 'Unexpected validator'; end if;
 execute replace(src,'|BM_Tahun3_2023|','|NEW_PAPER_ID|BM_Tahun3_2023|');
 src:=pg_get_functiondef('public.quiz_writing(text,text,text,jsonb,bigint)'::regprocedure);
 if position('|BM_Tahun3_2023|' in src)=0 then raise exception 'Unexpected validator'; end if;
 execute replace(src,'|BM_Tahun3_2023|','|NEW_PAPER_ID|BM_Tahun3_2023|');
end $migration$;
~~~

Replace NEW_PAPER_ID with the real filename stem before running. Confirm the SQL Editor reports success. Use a transaction with a rollback test account for any required live verification, or mock the RPC in browser tests. Avoid logging private writing or PINs. Admin analytics can be checked without fetching student writing.

## Admin metrics and feedback

Registered is the number of current nickname accounts. Active now is distinct browser IDs seen in the previous five minutes. Today and seven-day visitors use the Malaysia calendar. The student list shows best stored section/module scores, not every historical attempt. Teacher feedback mark is separate from XP and best quiz score. Review is linked to the revision that was inspected, and the admin list flags later changes. Student original drafts and submitted versions can remain available after review.

Bahagian G in BM_Darjah5 uses task IDs BM_Darjah5_G_1 through _8 in both score and writing RPCs. Preserve the topic order in penulisan.js.


Karangan Bergambar 3 (BM_Darjah5_Karangan2.html) uses BM_Darjah5_Karangan2_1 through _8 for both draft and score RPCs.
## Parent mode migration

parent-mode.sql is the applied migration. quiz_private.parent_sessions stores only a SHA-256 ticket digest and two-hour expiry. quiz_parent_session(op, secret) accepts login (admin password) or logout (ticket). quiz_admin accepts a valid parent ticket or the existing password. The frontend keeps the temporary ticket in sessionStorage to navigate workbooks. Password rotation should also revoke outstanding parent sessions if immediate revocation is desired.

Additional quiz_writing task IDs: BM_Darjah3_Q_<group 1–8>_<question 1–3>, BM_Darjah3_Ujian_Q_<question 1–8>, BM_Darjah5_Q_<group 1–3>_<question 1–4>, BM_Darjah5_F_<topic 1–3>. These capture objective attempts and paper-writing completion without changing quiz_student best scores. Objective payload is {answer, attempts:[{answer,ok}], done, firstCorrect}; the parent uses quiz_admin read/review and quiz_feedback. Legacy answers that were never stored cannot be recovered.


## Darjah 4 workbook review

Apply darjah4-parent.sql to extend quiz_writing to all 13 Darjah 4 module filename stems. The payload is {version:1,actions,submitted,percent}. It stores answer interaction references and input values in the existing draft/submitted revisions. quiz_student continues to persist best submitted scores. Parent mode replays the snapshot against the original workbook and uses quiz_admin read/review for a separate parent mark and feedback. Existing Siri 5/6 individual essay IDs remain valid. Earlier objective answers that were never stored cannot be recovered.

## Tier avatar preference

The applied tier-avatar.sql migration adds players.avatar with the default bear and permits only bear, harimau and kancil. quiz_avatar(op, token, choice) loads or saves that preference using quiz_student load authentication. Avatar artwork is chosen on the client from the existing score-derived rank and only the character ID is stored in Supabase. The RPC returns {avatar} or {error}.
