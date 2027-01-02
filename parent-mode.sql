-- Applied to the Quiz Sekolah Supabase project. Parent session and objective response storage.
begin;
create table if not exists quiz_private.parent_sessions(ticket bytea primary key,expires timestamptz not null);
alter table quiz_private.parent_sessions enable row level security;
revoke all on quiz_private.parent_sessions from public,anon,authenticated;
create or replace function public.quiz_parent_session(op text,secret text) returns jsonb language plpgsql security definer set search_path='' as $$
declare t text; begin
 if op='logout' then delete from quiz_private.parent_sessions where ticket=extensions.digest(secret,'sha256');return jsonb_build_object('ok',true);end if;
 if op<>'login' or secret is null or octet_length(secret)>72 or not exists(select 1 from quiz_private.admin_keys where verifier is not null and verifier=extensions.crypt(secret,verifier)) then return jsonb_build_object('error','denied');end if;
 delete from quiz_private.parent_sessions where expires<=now();
 t:=encode(extensions.gen_random_bytes(32),'hex');
 insert into quiz_private.parent_sessions values(extensions.digest(t,'sha256'),now()+interval '2 hours');
 return jsonb_build_object('token',t);
end $$;
revoke all on function public.quiz_parent_session(text,text) from public,authenticated;
grant execute on function public.quiz_parent_session(text,text) to anon;
do $migration$
declare src text; old_guard text:='not exists(select 1 from quiz_private.admin_keys where verifier is not null and verifier=extensions.crypt(access_key,verifier))';
begin
 src:=pg_get_functiondef('public.quiz_admin(text,text,text,text,bigint,text,text,int)'::regprocedure);
 if position('quiz_private.parent_sessions' in src)=0 then
  if position(old_guard in src)=0 then raise exception 'Unexpected admin validator';end if;
  execute replace(src,old_guard,'(not exists(select 1 from quiz_private.parent_sessions where ticket=extensions.digest(access_key,''sha256'') and expires>now()) and '||old_guard||')');
 end if;
 src:=pg_get_functiondef('public.quiz_writing(text,text,text,jsonb,bigint)'::regprocedure);
 if position('BM_Darjah3_Q_[1-8]_[1-3]' in src)=0 then
  if position('BM_Darjah5_G_[1-8]|' in src)=0 then raise exception 'Unexpected writing validator';end if;
  execute replace(src,'BM_Darjah5_G_[1-8]|','BM_Darjah3_Q_[1-8]_[1-3]|BM_Darjah3_Ujian_Q_[1-8]|BM_Darjah5_Q_[1-3]_[1-4]|BM_Darjah5_F_[1-3]|BM_Darjah5_G_[1-8]|');
 end if;
end $migration$;
commit;
