import type { Order, Product } from "./types";

export const categories = [
  {name:"Autocuidado",slug:"autocuidado",icon:"✦",description:"Momentos para volver a ti"},
  {name:"Bienestar en pareja",slug:"pareja",icon:"♡",description:"Conexión y complicidad"},
  {name:"Masaje y aromas",slug:"masaje",icon:"◌",description:"Texturas que despiertan"},
  {name:"Accesorios",slug:"accesorios",icon:"◇",description:"Detalles con intención"},
];
export const products: Product[] = [
  {id:"p1",slug:"bruma-calma",name:"Bruma Calma",sku:"SI-BC-101",description:"Bruma aromática de notas suaves creada para acompañar tus rituales de descanso y conexión. Fórmula delicada y presentación discreta.",category:"autocuidado",price:18990,compareAtPrice:22990,stock:14,status:"offer",featured:true,isNew:false,variants:["Rosa suave","Lavanda"],tone:"#b9788c"},
  {id:"p2",slug:"aceite-luz",name:"Aceite de masaje Luz",sku:"SI-AL-204",description:"Aceite sedoso de masaje, de aroma sutil y textura liviana. Ideal para regalar o transformar una pausa cotidiana.",category:"masaje",price:24990,stock:9,status:"available",featured:true,isNew:true,variants:["Ámbar","Sin aroma"],tone:"#d4a35f"},
  {id:"p3",slug:"set-complicidad",name:"Set Complicidad",sku:"SI-SC-318",description:"Una selección elegante para compartir: aceite, vela y tarjetas de conversación en una caja de presentación neutra.",category:"pareja",price:42990,compareAtPrice:49990,stock:6,status:"offer",featured:true,isNew:false,variants:["Clásico"],tone:"#733049"},
  {id:"p4",slug:"vela-ritual",name:"Vela Ritual",sku:"SI-VR-112",description:"Vela de cera vegetal con fragancia envolvente y vaso reutilizable. Una luz cálida para crear tu propio ambiente.",category:"autocuidado",price:15990,stock:18,status:"available",featured:true,isNew:true,variants:["Higo","Té blanco"],tone:"#deb8a6"},
  {id:"p5",slug:"antifaz-seda",name:"Antifaz de satén Nube",sku:"SI-AN-077",description:"Antifaz suave, liviano y ajustable. Incluye bolsa de guardado para mantenerlo protegido.",category:"accesorios",price:12990,stock:20,status:"available",featured:false,isNew:true,variants:["Burdeos","Rosa","Negro"],tone:"#6f1d3b"},
  {id:"p6",slug:"kit-pausa",name:"Kit Pausa",sku:"SI-KP-431",description:"Una pausa completa con bruma, antifaz y guía breve de respiración consciente.",category:"autocuidado",price:31990,compareAtPrice:37990,stock:8,status:"offer",featured:false,isNew:true,variants:["Rosa"],tone:"#c98da0"},
  {id:"p7",slug:"aceite-sereno",name:"Aceite Sereno",sku:"SI-AS-221",description:"Aceite corporal de rápida absorción con aroma herbal muy suave.",category:"masaje",price:21990,stock:0,status:"soldout",featured:false,isNew:false,variants:["30 ml"],tone:"#8b6f61"},
  {id:"p8",slug:"tarjetas-conexion",name:"Tarjetas Conexión",sku:"SI-TC-510",description:"Cincuenta preguntas para abrir conversaciones honestas, lúdicas y significativas.",category:"pareja",price:19990,stock:15,status:"available",featured:false,isNew:false,variants:["Edición 1"],tone:"#98566c"},
];
export const faqs = [
  {q:"¿El paquete indica lo que compré?",a:"No. Usamos cajas o sobres neutros, sin logos ni palabras que revelen su contenido."},
  {q:"¿Cuánto demora el despacho?",a:"La preparación demora 1 a 2 días hábiles. El tránsito depende de la región y se informa en el checkout."},
  {q:"¿Puedo pedir orientación?",a:"Sí. Escríbenos por WhatsApp; te orientaremos de forma privada, respetuosa y sin juicios."},
  {q:"¿Qué medios de pago aceptan?",a:"Esta demo permite simular transferencia. Webpay Plus queda preparado para activarse con las credenciales oficiales."},
  {q:"¿Puedo cambiar un producto?",a:"Por higiene, solo aceptamos productos sellados y sin uso dentro del plazo legal. Revisa nuestra política de cambios."},
];
export const demoOrders: Order[] = [
  {id:"SI-1048",createdAt:"04 ago 2026",customer:"Camila R.",total:45970,status:"En preparación",items:2},
  {id:"SI-1047",createdAt:"03 ago 2026",customer:"Valentina M.",total:31990,status:"Pago confirmado",items:1},
  {id:"SI-1046",createdAt:"02 ago 2026",customer:"Daniela P.",total:58980,status:"Enviado",items:3},
];
export const formatPrice = (value:number) => new Intl.NumberFormat("es-CL",{style:"currency",currency:"CLP",maximumFractionDigits:0}).format(value);
