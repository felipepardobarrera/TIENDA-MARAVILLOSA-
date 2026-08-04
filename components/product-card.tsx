"use client";
import Link from "next/link";
import type { Product } from "@/lib/types";
import { formatPrice } from "@/lib/demo-data";
import { useStore } from "./store-provider";
export function ProductCard({product}:{product:Product}){const {add}=useStore();const discount=product.compareAtPrice?Math.round((1-product.price/product.compareAtPrice)*100):0;return <article className="product-card card"><Link href={`/productos/${product.slug}`} className="product-visual" style={{"--tone":product.tone} as React.CSSProperties} aria-label={`Ver ${product.name}`}>{discount>0&&<span className="sale-badge">-{discount}%</span>}{product.isNew&&<span className="new-badge">Nuevo</span>}</Link><div className="product-info"><span>{categoriesLabel(product.category)}</span><h3><Link href={`/productos/${product.slug}`}>{product.name}</Link></h3><div className="price"><b>{formatPrice(product.price)}</b>{product.compareAtPrice&&<del>{formatPrice(product.compareAtPrice)}</del>}</div><button disabled={!product.stock} onClick={()=>add(product,1,product.variants[0])} className="btn btn-secondary">{product.stock?"Agregar al carrito":"Agotado"}</button></div></article>}
function categoriesLabel(slug:string){return ({autocuidado:"Autocuidado",pareja:"Bienestar en pareja",masaje:"Masaje y aromas",accesorios:"Accesorios"} as Record<string,string>)[slug]||slug}
