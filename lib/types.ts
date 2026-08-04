export type Product = { id:string; slug:string; name:string; sku:string; description:string; category:string; price:number; compareAtPrice?:number; stock:number; status:"available"|"soldout"|"offer"; featured:boolean; isNew:boolean; variants:string[]; tone:string };
export type CartItem = { product: Product; quantity:number; variant:string };
export type Order = { id:string; createdAt:string; customer:string; total:number; status:string; items:number };
