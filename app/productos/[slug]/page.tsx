import { notFound } from "next/navigation";
import { products } from "@/lib/demo-data";
import { ProductDetail } from "@/components/product-detail";
import { ProductCard } from "@/components/product-card";
export function generateStaticParams(){return products.map(p=>({slug:p.slug}))}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const p=products.find(x=>x.slug===slug);return {title:p?.name||"Producto",description:p?.description}}
export default async function ProductPage({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const p=products.find(x=>x.slug===slug);if(!p)notFound();const related=products.filter(x=>x.category===p.category&&x.id!==p.id).slice(0,3);return <div className="section"><div className="container"><ProductDetail product={p}/><section className="related"><div className="section-head"><div><span className="eyebrow">También podría gustarte</span><h2 className="display">Productos relacionados</h2></div></div><div className="product-grid">{related.map(x=><ProductCard product={x} key={x.id}/>)}</div></section></div></div>}
