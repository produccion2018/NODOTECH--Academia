create policy "Students can upload their own residence documents"
on storage.objects for insert to authenticated
with check (
  bucket_id = 'residence-documents'
  and (storage.foldername(name))[1] = (select auth.uid())::text
);

create policy "Students and administrators can read residence documents"
on storage.objects for select to authenticated
using (
  bucket_id = 'residence-documents'
  and (
    (storage.foldername(name))[1] = (select auth.uid())::text
    or (select public.has_role((select auth.uid()), 'admin'))
  )
);

create policy "Students can replace their own residence documents"
on storage.objects for update to authenticated
using (
  bucket_id = 'residence-documents'
  and (storage.foldername(name))[1] = (select auth.uid())::text
)
with check (
  bucket_id = 'residence-documents'
  and (storage.foldername(name))[1] = (select auth.uid())::text
);

create policy "Students can remove their own residence documents"
on storage.objects for delete to authenticated
using (
  bucket_id = 'residence-documents'
  and (storage.foldername(name))[1] = (select auth.uid())::text
);