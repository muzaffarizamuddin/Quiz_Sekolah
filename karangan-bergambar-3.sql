-- Add all eight Karangan Bergambar 3 task IDs.
do $migration$
declare src text;
begin
 src:=pg_get_functiondef('public.quiz_student(text,text,text,text,text,int)'::regprocedure);
 if position('BM_Darjah5_Karangan2_[1-8]' in src)=0 then
  if position('BM_Darjah5_G_[1-8]|' in src)=0 then raise exception 'Unexpected score validator'; end if;
  execute replace(src,'BM_Darjah5_G_[1-8]|','BM_Darjah5_Karangan2_[1-8]|BM_Darjah5_G_[1-8]|');
 end if;
 src:=pg_get_functiondef('public.quiz_writing(text,text,text,jsonb,bigint)'::regprocedure);
 if position('BM_Darjah5_Karangan2_[1-8]' in src)=0 then
  if position('BM_Darjah5_G_[1-8]|' in src)=0 then raise exception 'Unexpected writing validator'; end if;
  execute replace(src,'BM_Darjah5_G_[1-8]|','BM_Darjah5_Karangan2_[1-8]|BM_Darjah5_G_[1-8]|');
 end if;
end $migration$;
