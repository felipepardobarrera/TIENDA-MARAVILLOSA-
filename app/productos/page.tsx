import type { Metadata } from "next";
import { Catalog } from "@/components/catalog";
export const metadata:Metadata={title:"Productos",description:"Explora productos de autocuidado y bienestar con despacho discreto en Chile."};
export default function ProductsPage(){return <><section className="page-hero"><div className="container"><span className="eyebrow">Nuestra selección</span><h1 className="display">Bienestar, a tu manera</h1><p>Productos elegidos con cuidado para acompañar tus momentos de conexión y autocuidado.</p></div></section><Catalog/></>}
