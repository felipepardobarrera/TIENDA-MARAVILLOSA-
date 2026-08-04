/* eslint-disable react-hooks/set-state-in-effect */
"use client";
import { createContext, useContext, useEffect, useMemo, useState } from "react";
import type { CartItem, Product } from "@/lib/types";

type StoreContextValue = {cart:CartItem[];count:number;add:(p:Product,q:number,v:string)=>void;update:(id:string,v:string,q:number)=>void;remove:(id:string,v:string)=>void;clear:()=>void};
const StoreContext = createContext<StoreContextValue|null>(null);
const KEY="secreto-intimo-cart-v1";
export function StoreProvider({children}:{children:React.ReactNode}) {
  const [cart,setCart]=useState<CartItem[]>([]);
  const [ready,setReady]=useState(false);
  useEffect(()=>{try{const saved=localStorage.getItem(KEY); if(saved)setCart(JSON.parse(saved));}catch{} setReady(true)},[]);
  useEffect(()=>{if(ready)localStorage.setItem(KEY,JSON.stringify(cart))},[cart,ready]);
  const value=useMemo<StoreContextValue>(()=>({cart,count:cart.reduce((s,i)=>s+i.quantity,0),add:(p,q,v)=>setCart(c=>{const hit=c.find(i=>i.product.id===p.id&&i.variant===v);return hit?c.map(i=>i===hit?{...i,quantity:Math.min(p.stock,i.quantity+q)}:i):[...c,{product:p,quantity:Math.min(q,p.stock),variant:v}]}),update:(id,v,q)=>setCart(c=>c.map(i=>i.product.id===id&&i.variant===v?{...i,quantity:Math.max(1,Math.min(q,i.product.stock))}:i)),remove:(id,v)=>setCart(c=>c.filter(i=>!(i.product.id===id&&i.variant===v))),clear:()=>setCart([])}),[cart]);
  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}
export function useStore(){const c=useContext(StoreContext);if(!c)throw new Error("StoreProvider faltante");return c}
