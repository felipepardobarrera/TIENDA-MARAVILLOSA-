/** Cliente REST mínimo para evitar exponer la service-role key en el navegador. */
const url=process.env.NEXT_PUBLIC_SUPABASE_URL;const anon=process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
export const isSupabaseConfigured=Boolean(url&&anon);
export async function supabaseRest<T>(table:string,query=""):Promise<T>{if(!url||!anon)throw new Error("Supabase no configurado");const res=await fetch(`${url}/rest/v1/${table}?${query}`,{headers:{apikey:anon,Authorization:`Bearer ${anon}`},next:{revalidate:60}});if(!res.ok)throw new Error("No fue posible consultar Supabase");return res.json()}
