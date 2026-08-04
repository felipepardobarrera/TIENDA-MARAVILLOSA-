insert into public.categories(slug,name,description) values
('autocuidado','Autocuidado','Momentos para volver a ti'),('pareja','Bienestar en pareja','Conexión y complicidad'),
('masaje','Masaje y aromas','Texturas que despiertan'),('accesorios','Accesorios','Detalles con intención') on conflict do nothing;
insert into public.store_settings(key,value) values
('brand','{"name":"Secreto Íntimo","country":"Chile","currency":"CLP"}'),
('contact','{"whatsapp":"56900000000","email":"hola@secreto-intimo.cl","instagram":""}'),
('hero','{"eyebrow":"Autocuidado sin tabúes","title":"Bienestar que se siente propio."}') on conflict do nothing;
