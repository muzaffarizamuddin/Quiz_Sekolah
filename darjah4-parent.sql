-- Allow complete Darjah 4 workbook snapshots in the existing writing RPC.
do $migration$
declare src text;
begin
 src:=pg_get_functiondef('public.quiz_writing(text,text,text,jsonb,bigint)'::regprocedure);
 if position('Sains_Darjah4_Quiz(_[234])?' in src)=0 then
  if position('BM_Darjah5_G_[1-8]|' in src)=0 then raise exception 'Unexpected writing validator'; end if;
  execute replace(src,'BM_Darjah5_G_[1-8]|','Sains_Darjah4_Quiz(_[234])?|BM_Karangan_Siri[56]|English_UASA_Paper_[AB]|BM_PSA_Kertas_Latihan|(MT|SN)_Kertas_(PSA|UASA)|BM_Darjah5_G_[1-8]|');
 end if;
end $migration$;
