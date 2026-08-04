import { NextResponse } from "next/server";
export async function POST(){return NextResponse.json({error:"Webpay Plus aún no está activado. Configura las credenciales oficiales de Transbank y reemplaza este adaptador."},{status:501})}
