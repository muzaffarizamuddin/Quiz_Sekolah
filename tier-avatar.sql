-- Student avatar preference. Rank is still derived from quiz scores in family.js.
begin;
alter table quiz_private.players
 add column if not exists avatar text not null default 'bear' check (avatar in ('bear','harimau','kancil'));

create or replace function public.quiz_avatar(op text, token text, choice text default null)
returns jsonb
language plpgsql
security definer
set search_path=''
as $$
declare profile jsonb; student text; selected text;
begin
 if op is null or op not in ('load','save') or token is null then
  return jsonb_build_object('error','invalid');
 end if;
 if op='save' and (choice is null or choice not in ('bear','harimau','kancil')) then
  return jsonb_build_object('error','invalid');
 end if;
 profile:=public.quiz_student(op=>'load',token=>quiz_avatar.token)::jsonb;
 student:=profile->>'name';
 if student is null then return jsonb_build_object('error','denied'); end if;
 if op='save' then
  update quiz_private.players set avatar=choice where nick=student returning avatar into selected;
 else
  select avatar into selected from quiz_private.players where nick=student;
 end if;
 if selected is null then return jsonb_build_object('error','denied'); end if;
 return jsonb_build_object('avatar',selected);
end;
$$;
revoke all on function public.quiz_avatar(text,text,text) from public,authenticated;
grant execute on function public.quiz_avatar(text,text,text) to anon;
commit;
