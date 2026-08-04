# Secreto Íntimo

Tienda online responsive de bienestar íntimo para adultos, creada con Next.js, TypeScript y Tailwind CSS. Funciona de inmediato con datos de demostración y queda preparada para usar Supabase y Webpay Plus.

## Funciones incluidas

- Inicio editorial con categorías, destacados, novedades, ofertas, beneficios, preguntas frecuentes y newsletter.
- Catálogo con búsqueda, filtros, orden, disponibilidad y carga progresiva.
- Fichas con galería, variantes, stock, cantidades, WhatsApp y relacionados.
- Carrito persistente en `localStorage`, cupón demo `BIENVENIDA10`, cálculo de envío y resumen por WhatsApp.
- Checkout validado, confirmación y adaptador reservado para Webpay Plus.
- Verificación +18 persistente, páginas legales, SEO, sitemap, robots, 404 y manejo de errores.
- Panel administrativo demo con productos, pedidos, categorías, cupones, configuración y carga múltiple de imágenes.
- Esquema Supabase completo, relaciones, índices, RLS, políticas de Storage y datos iniciales.

## Iniciar localmente

Requiere Node.js 22.13 o posterior.

```bash
cp .env.example .env.local
npm install
npm run dev
```

Abre `http://localhost:3000`. El panel está en `/admin`; en modo demo usa `admin@demo.cl` y `demo1234`. Estas credenciales son solo datos locales de muestra y deben desaparecer al conectar Supabase Auth.

Comprobaciones:

```bash
npm run lint
npm test
npm run build
```

## Configurar Supabase

1. Crea un proyecto en Supabase y copia `.env.example` como `.env.local`.
2. Completa `NEXT_PUBLIC_SUPABASE_URL` y `NEXT_PUBLIC_SUPABASE_ANON_KEY`. La `SUPABASE_SERVICE_ROLE_KEY` se usa solo en servidor y jamás debe tener prefijo `NEXT_PUBLIC_`.
3. En el SQL Editor ejecuta `supabase/migrations/202608040001_initial.sql` y luego `supabase/seed.sql`.
4. En Authentication crea el primer usuario con correo y contraseña. Copia su UUID desde `auth.users` y ejecuta:

```sql
insert into public.admin_users (user_id) values ('UUID-DEL-USUARIO');
```

5. Reemplaza la fuente demo de `lib/demo-data.ts` por consultas de `lib/supabase.ts` y conecta las mutaciones del panel a rutas de servidor autenticadas. Las políticas ya limitan las escrituras a usuarios incluidos en `admin_users`.

Las imágenes deben cargarse al bucket `product-images`; acepta JPG, PNG y WebP de hasta 5 MB. En producción conviene redimensionar a WebP en servidor antes de guardar.

## Configurar Webpay Plus

El punto de entrada reservado está en `app/api/webpay/create/route.ts` y devuelve `501` hasta que se active. Contrata Webpay Plus, instala el SDK oficial de Transbank y configura `TRANSBANK_COMMERCE_CODE`, `TRANSBANK_API_KEY` y `TRANSBANK_ENVIRONMENT` únicamente en el servidor. Implementa creación, retorno y confirmación de transacción con validación de monto y orden en backend.

## Personalizar la tienda

- Colores, espaciados y estilo global: variables al inicio de `app/globals.css`.
- Nombre, WhatsApp, correo y despacho: `.env.local` y `lib/config.ts`.
- Logo temporal: componente `logo-mark` en `components/site-header.tsx` y `components/site-footer.tsx`.
- Productos demo: `lib/demo-data.ts`.
- Banner: contenido en `app/page.tsx`; al conectar Supabase puede leerse desde `store_settings`.
- Textos legales: `app/[legal]/page.tsx`. Deben validarse con asesoría jurídica chilena.

## Antes de publicar oficialmente

- Conectar las consultas y operaciones reales de Supabase, probar RLS y reemplazar el login demo por Supabase Auth.
- Contratar Transbank y completar la certificación/integración de Webpay Plus.
- Configurar transportista, tarifas reales, dominio, correo transaccional y analítica con consentimiento.
- Reemplazar datos, logo y visuales demo por contenido definitivo; verificar stock, precios e impuestos.
- Encargar revisión legal de términos, privacidad, cookies, retracto, garantía y políticas sanitarias.
- Ejecutar pruebas reales de compra, seguridad, accesibilidad y rendimiento en un entorno de staging.

Nunca guardes `.env.local`, claves privadas o credenciales en Git.
