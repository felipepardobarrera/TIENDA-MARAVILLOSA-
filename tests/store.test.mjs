import test from "node:test";import assert from "node:assert/strict";
test("el total respeta cantidades y despacho",()=>{const items=[{price:18990,quantity:2},{price:15990,quantity:1}];const subtotal=items.reduce((s,i)=>s+i.price*i.quantity,0);const shipping=subtotal>=59990?0:3990;assert.equal(subtotal,53970);assert.equal(shipping,3990);assert.equal(subtotal+shipping,57960)});
test("el descuento de bienvenida es diez por ciento",()=>{const subtotal=50000;assert.equal(Math.round(subtotal*.1),5000)});
