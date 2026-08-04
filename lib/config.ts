export const storeConfig = {
  name: process.env.NEXT_PUBLIC_STORE_NAME || "Secreto Íntimo",
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "56900000000",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "hola@secreto-intimo.cl",
  shippingFlat: Number(process.env.NEXT_PUBLIC_SHIPPING_FLAT || 3990),
};
export function whatsappUrl(message:string) { return `https://wa.me/${storeConfig.whatsapp}?text=${encodeURIComponent(message)}`; }
